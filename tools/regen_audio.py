# -*- coding: utf-8 -*-
"""
regen_audio.py — 用微軟神經網路語音(edge-tts)重新產生全部單字音檔

為什麼要這個腳本:
  v4.4.0 起的音檔是 espeak-ng 產生的,保證是西班牙文發音,但聽起來很機械。
  這個腳本改用微軟 Edge 的神經網路語音,音質接近真人,而且免費。

檔名規則跟原本一樣(單字文字的 MD5 前 12 碼),所以:
  - 舊音檔會被直接覆蓋,app.js 完全不用改
  - 還沒有音檔的新單字會補上,並自動更新 audio_map.js

用法(在 repo 資料夾裡執行,或直接雙擊同資料夾的 regen_audio.bat):
  python tools/regen_audio.py --sample      先產生試聽檔,比較三種聲音
  python tools/regen_audio.py               用預設聲音重新產生全部音檔
  python tools/regen_audio.py --voice es-ES-AlvaroNeural   指定聲音

中途中斷沒關係,再執行一次會從上次停下的地方繼續。
"""
import argparse
import asyncio
import hashlib
import os
import re
import sys

try:
    import edge_tts
except ImportError:
    print("還沒安裝 edge-tts,請先執行: python -m pip install edge-tts")
    sys.exit(1)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(ROOT, "audio")
MAP_FILE = os.path.join(ROOT, "audio_map.js")
DONE_FILE = os.path.join(ROOT, "tools", ".regen_done.txt")
SAMPLE_DIR = os.path.join(ROOT, "audio_samples")

DEFAULT_VOICE = "es-ES-ElviraNeural"
SAMPLE_VOICES = ["es-ES-ElviraNeural", "es-ES-AlvaroNeural", "es-MX-DaliaNeural"]
SAMPLE_WORDS = ["hola", "despertarse", "ferrocarril", "taiwanés / taiwanesa", "copia de seguridad", "Soy de Taiwán."]
CONCURRENCY = 4
RETRIES = 4


def read_words():
    """從 word_bank.js / theme_bank.js 抓出所有單字的 es 欄位(去重、保留順序)。"""
    words, seen = [], set()
    pat = re.compile(r'\bes: "((?:[^"\\]|\\.)*)"')
    for name in ("word_bank.js", "theme_bank.js"):
        with open(os.path.join(ROOT, name), encoding="utf-8") as f:
            for m in pat.finditer(f.read()):
                w = m.group(1).replace('\\"', '"')
                if w not in seen:
                    seen.add(w)
                    words.append(w)
    return words


def file_name(word):
    return hashlib.md5(word.encode("utf-8")).hexdigest()[:12] + ".mp3"


def speak_text(word):
    """把畫面上的寫法轉成適合朗讀的文字。
    'taiwanés / taiwanesa' → 'taiwanés, taiwanesa'(兩個都唸)
    'cabrón/a'、'chulo/a' → 只唸陽性(唸出 '斜線 a' 沒有意義)"""
    t = re.sub(r"(\w+)/(as?|os?|es)\b", r"\1", word)
    t = t.replace(" / ", ", ").replace("/", ", ")
    return t


async def synth(text, voice, path):
    last = None
    for attempt in range(RETRIES):
        try:
            tmp = path + ".part"
            await edge_tts.Communicate(text, voice).save(tmp)
            if os.path.getsize(tmp) < 500:
                raise RuntimeError("音檔太小,可能失敗")
            os.replace(tmp, path)
            return
        except Exception as e:  # 網路不穩時重試
            last = e
            await asyncio.sleep(2 * (attempt + 1))
    raise last


async def run_sample():
    os.makedirs(SAMPLE_DIR, exist_ok=True)
    for voice in SAMPLE_VOICES:
        text = ". ".join(speak_text(w).rstrip(".") for w in SAMPLE_WORDS) + "."
        out = os.path.join(SAMPLE_DIR, voice + ".mp3")
        await synth(text, voice, out)
        print("  已產生", out)
    print("\n試聽檔在 audio_samples 資料夾,聽完選一個聲音再跑完整版。")
    print("(audio_samples 只是試聽用,不用上傳到 GitHub)")


def load_done():
    if not os.path.exists(DONE_FILE):
        return set()
    with open(DONE_FILE, encoding="utf-8") as f:
        return set(line.rstrip("\n") for line in f if line.strip())


def write_map(words):
    """重寫 audio_map.js:保留原本的檔頭與已有的項目順序,新單字接在後面。"""
    with open(MAP_FILE, encoding="utf-8") as f:
        src = f.read()
    head = src[: src.index("const AUDIO_MAP = {")]
    existing = re.findall(r'^\s*"((?:[^"\\]|\\.)*)": "([0-9a-f]+\.mp3)",', src, re.M)
    entries = dict((k.replace('\\"', '"'), v) for k, v in existing)
    for w in words:
        if os.path.exists(os.path.join(AUDIO_DIR, file_name(w))):
            entries.setdefault(w, file_name(w))
    lines = ["const AUDIO_MAP = {"]
    for k, v in entries.items():
        key = k.replace("\\", "\\\\").replace('"', '\\"')
        lines.append(f'  "{key}": "{v}",')
    lines.append("};\n")
    with open(MAP_FILE, "w", encoding="utf-8", newline="\n") as f:
        f.write(head + "\n".join(lines))
    return len(entries)


async def run_all(voice):
    words = read_words()
    done = load_done()
    todo = [w for w in words if f"{voice}\t{w}" not in done]
    print(f"聲音:{voice}")
    print(f"單字總數 {len(words)},這次要產生 {len(todo)} 個(其餘之前已完成)\n")

    os.makedirs(AUDIO_DIR, exist_ok=True)
    sem = asyncio.Semaphore(CONCURRENCY)
    lock = asyncio.Lock()
    failed = []
    count = 0

    async def one(w):
        nonlocal count
        async with sem:
            try:
                await synth(speak_text(w), voice, os.path.join(AUDIO_DIR, file_name(w)))
                async with lock:
                    with open(DONE_FILE, "a", encoding="utf-8") as f:
                        f.write(f"{voice}\t{w}\n")
            except Exception as e:
                failed.append((w, str(e)))
            count += 1
            if count % 50 == 0 or count == len(todo):
                print(f"  進度 {count}/{len(todo)}")

    await asyncio.gather(*(one(w) for w in todo))
    total = write_map(words)
    print(f"\naudio_map.js 已更新,共 {total} 筆。")
    if failed:
        print(f"\n有 {len(failed)} 個失敗(多半是網路問題),再執行一次就會補做:")
        for w, e in failed[:20]:
            print("  -", w, "|", e[:80])
    else:
        print("全部完成!接下來到 GitHub Desktop 把 audio 資料夾和 audio_map.js 的變更 commit + push。")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--sample", action="store_true", help="只產生試聽檔")
    ap.add_argument("--voice", default=DEFAULT_VOICE)
    a = ap.parse_args()
    if sys.platform == "win32":
        asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())
    asyncio.run(run_sample() if a.sample else run_all(a.voice))


if __name__ == "__main__":
    main()
