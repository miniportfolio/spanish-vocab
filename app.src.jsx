const { useState, useEffect, useMemo, useCallback } = React;

// ---------------------------------------------------------------------------
// Lightweight inline-SVG icons (replaces lucide-react, which needs a bundler)
// ---------------------------------------------------------------------------
// v4.27.0: color 改放進 style——配色主題用 CSS 變數(var(--c-...)),SVG 屬性不一定吃 var(),style 一定吃。
const Icon = ({ children, size = 16, color, style, ...props }) =>
  React.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      ...props,
      style: color ? { color, ...style } : style,
    },
    children
  );

const Check = (props) =>
  React.createElement(Icon, props, React.createElement("polyline", { points: "20 6 9 17 4 12" }));

const X = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("line", { x1: 18, y1: 6, x2: 6, y2: 18 }),
    React.createElement("line", { x1: 6, y1: 6, x2: 18, y2: 18 })
  );

const RotateCcw = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("polyline", { points: "1 4 1 10 7 10" }),
    React.createElement("path", { d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10" })
  );

const Volume2 = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }),
    React.createElement("path", { d: "M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" })
  );

const BookOpenCheck = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("path", { d: "M12 21V7" }),
    React.createElement("path", {
      d: "M16 12l2 2 4-4M22 6v13a1 1 0 0 1-1 1h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5a4 4 0 0 1 4 2 4 4 0 0 1 4-2h5a1 1 0 0 1 1 1z",
    })
  );

// v4.39.0: 首頁「配色・設定」按鈕用的調色盤圖示(lucide palette)
const Palette = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("circle", { cx: 13.5, cy: 6.5, r: 0.5, fill: "currentColor" }),
    React.createElement("circle", { cx: 17.5, cy: 10.5, r: 0.5, fill: "currentColor" }),
    React.createElement("circle", { cx: 8.5, cy: 7.5, r: 0.5, fill: "currentColor" }),
    React.createElement("circle", { cx: 6.5, cy: 12.5, r: 0.5, fill: "currentColor" }),
    React.createElement("path", { d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 11.995 2z" })
  );

const Info = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("circle", { cx: 12, cy: 12, r: 10 }),
    React.createElement("line", { x1: 12, y1: 16, x2: 12, y2: 12 }),
    React.createElement("line", { x1: 12, y1: 8, x2: 12.01, y2: 8 })
  );

const ArrowLeft = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("line", { x1: 19, y1: 12, x2: 5, y2: 12 }),
    React.createElement("polyline", { points: "12 19 5 12 12 5" })
  );

const Star = ({ fill = "none", stroke = "currentColor", size = 16, ...props }) =>
  React.createElement(
    "svg",
    { width: size, height: size, viewBox: "0 0 24 24", fill, stroke, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", ...props },
    React.createElement("polygon", {
      points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
    })
  );

const Play = (props) =>
  React.createElement(Icon, props, React.createElement("polygon", { points: "5 3 19 12 5 21 5 3" }));

// v4.9.0: added for the check-in calendar / streak / points feature, and to
// replace the 📘 emoji on the plural sub-stage tile (user feedback: emoji
// render inconsistently across devices/system fonts; these inline-SVG icons
// match the rest of the app's icon style exactly instead).
const Sparkles = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("path", {
      d: "m12 3-1.9 5.8a2 2 0 0 1-1.287 1.288L3 12l5.8 1.9a2 2 0 0 1 1.288 1.287L12 21l1.9-5.8a2 2 0 0 1 1.287-1.288L21 12l-5.8-1.9a2 2 0 0 1-1.288-1.287Z",
    })
  );

const CalendarIcon = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("path", { d: "M8 2v4" }),
    React.createElement("path", { d: "M16 2v4" }),
    React.createElement("rect", { width: 18, height: 18, x: 3, y: 4, rx: 2 }),
    React.createElement("path", { d: "M3 10h18" })
  );

const Flame = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("path", {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
    })
  );

const Lock = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("rect", { width: 18, height: 11, x: 3, y: 11, rx: 2, ry: 2 }),
    React.createElement("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
  );

// v4.32.0: 「遊戲區」入口用的遊戲手把線條圖示
const IconGamepad = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("path", { d: "M6 11h4 M8 9v4" }),
    React.createElement("line", { x1: 15, y1: 12, x2: 15.01, y2: 12 }),
    React.createElement("line", { x1: 18, y1: 10, x2: 18.01, y2: 10 }),
    React.createElement("path", { d: "M17.3 5H6.7a4 4 0 0 0-3.9 3.2l-1.6 7.2a2.5 2.5 0 0 0 4.2 2.3L7.8 15h8.4l2.4 2.7a2.5 2.5 0 0 0 4.2-2.3l-1.6-7.2A4 4 0 0 0 17.3 5z" })
  );

// v4.20.0(改動G): 「圖書館」大單元的導覽用圖示(單純開書造型，跟標題用的
// BookOpenCheck 區分開來，避免兩個按鈕視覺太像)。
const BookOpen = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("path", { d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" }),
    React.createElement("path", { d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" })
  );

// v4.22.0(合併回上個session已上線的配對遊戲功能): 單字配對遊戲入口圖示，
// 取代原本每日隨堂測驗用的 Target 圖示；Target 已無其他地方使用，一併移除
// 避免留下死程式碼。
const Shuffle = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("polyline", { points: "16 3 21 3 21 8" }),
    React.createElement("line", { x1: 4, y1: 20, x2: 21, y2: 3 }),
    React.createElement("polyline", { points: "21 16 21 21 16 21" }),
    React.createElement("line", { x1: 15, y1: 15, x2: 21, y2: 21 }),
    React.createElement("line", { x1: 4, y1: 4, x2: 9, y2: 9 })
  );

// v4.21.0: 圖書館分類 pill 用的 6 個統一風格線條圖示，取代原本的 emoji
// (🔤🗣️👤🏠🪞❓)。跟主 App icon 同一套視覺語言：線條 + 圓角，用
// currentColor 上色，所以 pill 未選中/選中時顏色可以直接靠外層 style 控制，
// 不用另外準備兩套圖示。
const IconAlphabet = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("path", {
      d: "M4 4 h16 M4 4 v16 M4 20 h4 M4 12 h6 M13 8 v12 M13 8 h5 a3 3 0 0 1 0 6 h-5",
    })
  );

const IconSoundwave = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("path", { d: "M4 15 V9 a2 2 0 0 1 2 -2 h1 a2 2 0 0 1 2 2 v6" }),
    React.createElement("path", { d: "M4 12 h5" }),
    React.createElement("path", { d: "M15 15 V9 a2 2 0 0 1 2 -2 a2 2 0 0 1 2 2 v6" }),
    React.createElement("path", { d: "M15 12 h4" })
  );

const IconPeople = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("circle", { cx: 9, cy: 8, r: 3 }),
    React.createElement("path", { d: "M4 20 c0 -3.5 2.5 -6 5 -6 s5 2.5 5 6" }),
    React.createElement("circle", { cx: 18, cy: 9, r: 2.3 }),
    React.createElement("path", { d: "M15.5 20 c0 -2.8 1.5 -5 2.5 -5 s2.5 2.2 2.5 5" })
  );

const IconShield = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("path", { d: "M12 3 l7 4 v5 c0 5 -3 8 -7 9 c-4 -1 -7 -4 -7 -9 v-5 z" })
  );

const IconReflexive = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("path", { d: "M4 12 a8 8 0 0 1 14 -5.3" }),
    React.createElement("path", { d: "M18 3 v4 h-4" }),
    React.createElement("path", { d: "M20 12 a8 8 0 0 1 -14 5.3" }),
    React.createElement("path", { d: "M6 21 v-4 h4" })
  );

// v4.23.0: 「文法規則」那排 pill 用的線條圖示(跟上面的圖示同一個 Icon 外框)。
const IconScale = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("path", { d: "M12 3 v18" }),
    React.createElement("path", { d: "M5 7 h14" }),
    React.createElement("path", { d: "M5 7 l-3 7 a3 3 0 0 0 6 0 z" }),
    React.createElement("path", { d: "M19 7 l-3 7 a3 3 0 0 0 6 0 z" }),
    React.createElement("path", { d: "M8 21 h8" })
  );

const IconArrowState = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("circle", { cx: 5, cy: 12, r: 2 }),
    React.createElement("path", { d: "M9 12 h8" }),
    React.createElement("path", { d: "M14 9 l3 3 l-3 3" }),
    React.createElement("rect", { x: 18, y: 9, width: 4, height: 6, rx: 1 })
  );

const IconGlobe = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("circle", { cx: 12, cy: 12, r: 9 }),
    React.createElement("path", { d: "M3 12 h18" }),
    React.createElement("path", { d: "M12 3 a14 14 0 0 1 0 18 a14 14 0 0 1 0 -18" })
  );

// v4.30.0: 「職業與工作」文法卡用的公事包圖示。
const IconBriefcase = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("rect", { x: 3, y: 7, width: 18, height: 13, rx: 2 }),
    React.createElement("path", { d: "M9 7 V5 a1 1 0 0 1 1 -1 h4 a1 1 0 0 1 1 1 V7" }),
    React.createElement("path", { d: "M3 13 h18" })
  );

// v4.25.0: 冠詞卡用的圖示——直接寫「el」兩個字母，跟 IconInvertedQuestion 同一種做法。
const IconArticle = ({ size = 16, color = "currentColor", ...props }) =>
  React.createElement(
    "svg",
    { width: size, height: size, viewBox: "0 0 24 24", ...props },
    React.createElement("text", { x: 12, y: 17, fontSize: 14, style: { fill: color }, textAnchor: "middle", fontFamily: "Georgia, serif", fontWeight: 700, fontStyle: "italic" }, "el")
  );

// v4.26.0: 形容詞卡用的圖示——寫「-o/-a」，代表形容詞跟著名詞變性別。
const IconAdjective = ({ size = 16, color = "currentColor", ...props }) =>
  React.createElement(
    "svg",
    { width: size, height: size, viewBox: "0 0 24 24", ...props },
    React.createElement("text", { x: 12, y: 16.5, fontSize: 10.5, style: { fill: color }, textAnchor: "middle", fontFamily: "Georgia, serif", fontWeight: 700, fontStyle: "italic" }, "o/a")
  );

const IconInvertedQuestion = ({ size = 16, color = "currentColor", ...props }) =>
  React.createElement(
    "svg",
    { width: size, height: size, viewBox: "0 0 24 24", ...props },
    React.createElement(
      "text",
      {
        x: 12,
        y: 18,
        fontSize: 17,
        style: { fill: color },
        textAnchor: "middle",
        fontFamily: "Georgia, serif",
        fontWeight: 700,
      },
      "¿"
    )
  );

// v4.21.0(改動I): 「子音規則」pill 用的圖示——用一個對話框內含「abc」的
// 意象代表「逐字母查閱的發音細則」，跟「發音規則」的音波圖示做出區別。
const IconConsonant = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("rect", { x: 3, y: 5, width: 18, height: 12, rx: 3 }),
    React.createElement("path", { d: "M7 20 l3 -3" }),
    React.createElement("path", { d: "M7 10.5 h2.2 M7 14 h1.4" }),
    React.createElement("path", { d: "M13 14 v-3.5 a1.75 1.75 0 1 1 3.5 0 v3.5" })
  );

// v4.21.0(改動J): 「母音與雙三母音」pill 用的圖示——兩個交疊的圓，代表兩個
// 母音黏在一起變成一個雙母音的意象。
const IconVowelPair = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("circle", { cx: 9, cy: 12, r: 6 }),
    React.createElement("circle", { cx: 15, cy: 12, r: 6 })
  );

// v4.21.0(改動J): 「音節劃分」pill 用的圖示——三個分開的方塊，代表一個字被
// 切成好幾個音節的意象。
const IconSyllableSplit = (props) =>
  React.createElement(
    Icon,
    props,
    React.createElement("rect", { x: 3, y: 7, width: 4.5, height: 10, rx: 1.3 }),
    React.createElement("rect", { x: 10, y: 7, width: 4.5, height: 10, rx: 1.3 }),
    React.createElement("rect", { x: 17, y: 7, width: 4, height: 10, rx: 1.3 })
  );

// v4.21.0(改動J): 「語調與連音」pill 用的圖示——一條先升、持平、再降的曲線，
// 直接對應課本裡畫的肯定句語調曲線。
const IconIntonationCurve = (props) =>
  React.createElement(Icon, props, React.createElement("path", { d: "M3 16 C 7 6, 17 6, 21 16" }));

// ===========================================================================
// Config
// ===========================================================================
const STAGE_SIZE = 10; // words per small stage (小關)
const CHAPTERS_STAGE_COUNT = 10; // stages per chapter (大關) -> 100 words/chapter
// NOTE: architecture supports growing to 1000-word chapters (like a 7000-word
// list split into 1000/2000/3000...). Content is currently smaller, so most
// levels will only render a single chapter for now.

// ---------------------------------------------------------------------------
// Spaced-repetition config
// ---------------------------------------------------------------------------
// After a stage is first completed ("Day 1"), the app reminds the learner to
// come back and review on Day 2, Day 3, Day 7 and Day 14 (offsets below, in
// days, counted from the Day-1 completion date). This is a fixed-interval
// schedule (not a full SM-2 algorithm) intentionally kept simple so it's easy
// to reason about and to reuse for the mistake-book cycle below.
// Days-after-day1Date offsets for each review step. day1Date IS day 1, so to
// land the reminders exactly on day 2 / 3 / 7 / 14 we add 1 / 2 / 6 / 13 days
// (previously [2,3,7,14], which fired everything one day late — see CHANGELOG).
const SRS_SCHEDULE = [1, 2, 6, 13];
// Reminders are shown only inside the app (a badge on the stage tile) when it
// is opened on/after the due date — this is a static, backend-less HTML file
// so there is no way to reliably push notifications while the app is closed.
// v4.39.0: 點數/解鎖用的金色字，原本 #B98A2E 在米色底只有 2.8:1;改用主題變數 --c-gold(淺色主題深金、深色主題亮金)。
const GOLD_TEXT = "var(--c-gold)";
const MISTAKE_INFO = { label: "錯題本", color: "#C0392B", light: "#F5D9D4" };
const LOCAL_STORAGE_KEY = "esVocabApp.v1";
const PRIVACY_URL = "https://miniportfolio.github.io/privacy/"; // v4.43.0: Google Play 規定 App 內要有隱私權政策連結

// ---------------------------------------------------------------------------
// v4.29.0: 進度匯出／匯入
// 匯出檔是 JSON:{ app, schema, exportedAt, appVersion, data:{...與 localStorage 同欄位} }。
// 匯入前一律先驗證格式(validateProgressFile),不合格就整個拒絕、不改任何資料；
// 通過後套用前，會把目前進度先備份到 BACKUP_STORAGE_KEY。
// 之後若要加欄位：只能「加」不能改名/刪除(舊匯出檔缺欄位會用預設值補)。
// ---------------------------------------------------------------------------
const PROGRESS_FILE_APP = "esVocabApp";
const BACKUP_STORAGE_KEY = "esVocabApp.v1.backupBeforeImport";
const isPlainObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const isDateOrNull = (v) => v === null || v === undefined || (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v));
function validateProgressFile(parsed) {
  if (!isPlainObj(parsed) || parsed.app !== PROGRESS_FILE_APP || !isPlainObj(parsed.data)) return null;
  const d = parsed.data;
  for (const k of ["progress", "srs", "mistakes", "checkins", "bonusWeeks", "unlockedChapters", "gamePlays"]) {
    if (d[k] !== undefined && !isPlainObj(d[k])) return null;
  }
  if (d.points !== undefined && !(typeof d.points === "number" && isFinite(d.points) && d.points >= 0)) return null;
  for (const k of ["matchGameDate", "serEstarDate", "articlesDate", "agreeDate", "reflexDate", "examDate"]) {
    if (!isDateOrNull(d[k])) return null;
  }
  return {
    progress: d.progress || {},
    srs: d.srs || {},
    mistakes: d.mistakes || {},
    checkins: d.checkins || {},
    points: d.points || 0,
    bonusWeeks: d.bonusWeeks || {},
    unlockedChapters: d.unlockedChapters || {},
    matchGameDate: d.matchGameDate || null,
    serEstarDate: d.serEstarDate || null,
    articlesDate: d.articlesDate || null,
    agreeDate: d.agreeDate || null,
    reflexDate: d.reflexDate || null,
    examDate: d.examDate || null,
    gamePlays: d.gamePlays || {},
  };
}

// ---------------------------------------------------------------------------
// App info / version (shown on the "說明" screen)
// ---------------------------------------------------------------------------
// v4.18.0 item①(純加單字不用碰 app.js): APP_MAKER/APP_VERSION/APP_UPDATED/
// CHANGELOG moved OUT of this file into their own changelog.js (loaded as a
// plain global-scope <script>, same pattern as word_bank.js/theme_bank.js/
// audio_map.js — no import needed, just referenced as globals below). This
// means a release that's PURELY new vocabulary/theme data now only touches
// word_bank.js/theme_bank.js/audio_map.js + changelog.js — app.js (built
// from THIS file) genuinely does not change. To bump the version, edit
// changelog.js, not here.

// ===========================================================================
// Data: CEFR-leveled Spanish vocabulary
// ===========================================================================
const LEVELS = ["A1", "A2", "B1", "B2"];

const LEVEL_INFO = {
  A1: { label: "入門", color: "#5B7F5A", light: "#E7EFE3" },
  A2: { label: "初級", color: "#8A8A3C", light: "#F1F0DE" },
  B1: { label: "中級", color: GOLD_TEXT, light: "#F6EAD3" },
  B2: { label: "中高級", color: "#B85C2E", light: "#F5E0D0" },
};


// ===========================================================================
// Data: themed mini-units
// ===========================================================================
const THEMES = [
  "pronombres",
  "numeros",
  "preguntas",
  "dias",
  "meses",
  "estaciones",
  "comida",
  "paises",
  "historia",
  "coloquial",
  "tecnologia",
  "festividades",
  "hogar",
  "ropa",
  "transporte",
  "compras",
  "salud",
  "relaciones",
  "emociones",
  "trabajo",
  "escuela",
  "naturaleza",
  "ciudad",
  "descripciones",
  "ocio",
  "rutina",
];

const THEME_INFO = {
  pronombres: { label: "人稱代名詞", icon: "🙋", color: "#3E6E8E", light: "#DCE8EF" },
  numeros: { label: "數字", icon: "🔢", color: "#5B7F5A", light: "#E3EEE1" },
  preguntas: { label: "5W1H", icon: "❓", color: "#7A5A9E", light: "#EAE1F1" },
  dias: { label: "星期", icon: "📅", color: "#3E7E7E", light: "#DDEDED" },
  meses: { label: "月份", icon: "🗓️", color: "#8A6A3C", light: "#F0E7D6" },
  estaciones: { label: "季節", icon: "🍂", color: "#B06A2E", light: "#F3E2D2" },
  comida: { label: "食物", icon: "🍞", color: GOLD_TEXT, light: "#F6EAD3" },
  paises: { label: "國家名稱", icon: "🌍", color: "#3E6E5E", light: "#DDEDE6" },
  historia: { label: "歷史", icon: "🏛️", color: "#7A4A3A", light: "#EDE0DA" },
  coloquial: { label: "道地口語／俚語", icon: "💬", color: "#A13A5A", light: "#F2DCE4" },
  tecnologia: { label: "科技與現代生活", icon: "💻", color: "#4A5FA0", light: "#E2E5F3" },
  festividades: { label: "節慶與文化", icon: "🏮", color: "#C24E3A", light: "#F8E0D8" },
  hogar: { label: "居家生活", icon: "🏠", color: "#A6673E", light: "#F1E3D5" },
  ropa: { label: "衣著服飾", icon: "👕", color: "#B5546B", light: "#F3DEE3" },
  transporte: { label: "交通與出行", icon: "🚌", color: "#4A7FA5", light: "#DFEAF2" },
  compras: { label: "購物與金錢", icon: "🛍️", color: "#9B8B3D", light: "#EEEAD1" },
  salud: { label: "身體與健康", icon: "🩺", color: "#3D8F7A", light: "#DBEFE9" },
  relaciones: { label: "人與關係", icon: "👨‍👩‍👧", color: "#C97B5A", light: "#F5E3DA" },
  emociones: { label: "情緒、個性與感受", icon: "😊", color: "#8A5FA8", light: "#EBE1F2" },
  trabajo: { label: "工作與職場", icon: "💼", color: "#38517A", light: "#DCE3EE" },
  escuela: { label: "學校與學習", icon: "🎓", color: "#2E8288", light: "#D9EEEF" },
  naturaleza: { label: "自然與環境", icon: "🌿", color: "#4C7A3D", light: "#E0EDDA" },
  ciudad: { label: "城市與公共場所", icon: "🏙️", color: "#8A7B6B", light: "#EFEAE2" },
  descripciones: { label: "描述與形容", icon: "🎨", color: "#93567E", light: "#EEE0EA" },
  ocio: { label: "興趣、娛樂與休閒", icon: "🎮", color: "#C4832E", light: "#F5E5CC" },
  // v4.23.0: 反身動詞(動作)+ estar 過去分詞(狀態)
  rutina: { label: "日常作息與狀態", icon: "⏰", color: "#5E7A9E", light: "#E1E8F1" },
};


// ===========================================================================
// Utilities
// ===========================================================================
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function chunkStages(words) {
  const stages = [];
  for (let i = 0; i < words.length; i += STAGE_SIZE) {
    stages.push({ index: stages.length, words: words.slice(i, i + STAGE_SIZE) });
  }
  return stages;
}

// v4.17.0 item⑧⑨: a couple of themes have too few words to split cleanly
// by the fixed STAGE_SIZE=10 rule — meses has exactly 12 (a 10-word stage +
// a 2-word stage), reads more naturally as a single stage covering the
// whole theme. Only theme mode uses this; level banks (A1-B2) always use
// the regular fixed-size chunking.
// v4.22.0: pronombres 移出這個清單——原本只有 11 個字才需要強制單關卡，
// 但 v4.21.0(改動I之前)已經擴充成 22 張「代名詞+ser/estar」卡，字數夠
// 多，改用正常的固定 10 字一關切分(10+10+2)更合理，不用再特例處理。
const SINGLE_STAGE_THEMES = ["meses"];

function chunkStagesForTheme(themeKey, words) {
  if (SINGLE_STAGE_THEMES.includes(themeKey)) {
    return words.length ? [{ index: 0, words }] : [];
  }
  return chunkStages(words);
}

function chunkChapters(stages) {
  const chapters = [];
  for (let i = 0; i < stages.length; i += CHAPTERS_STAGE_COUNT) {
    const stageSlice = stages.slice(i, i + CHAPTERS_STAGE_COUNT);
    const firstWordNum = i * STAGE_SIZE + 1;
    const lastWordNum = i * STAGE_SIZE + stageSlice.reduce((n, s) => n + s.words.length, 0);
    chapters.push({ index: chapters.length, stages: stageSlice, range: `${firstWordNum}-${lastWordNum}` });
  }
  return chapters;
}

function normalizeEs(str) {
  return str
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    // v4.44.0: 標點不列入對錯(¿ ? ¡ ! . , 引號等),少打不算錯；連字號當成空格。
    .replace(/[-\u2010-\u2015]/g, " ")
    .replace(/[^\p{L}\p{N}\s/]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}
// 沒輸入，或只打了標點、空白
const isBlankAnswer = (str) => normalizeEs(str || "") === "";

// Some entries store alternate forms in one field, e.g. "tío / tía" or
// "cabrón/a". Accept a match against the full string OR any "/"-separated
// piece, so users aren't forced to type the exact combined notation.
// Accents are already stripped by normalizeEs, so plain English-keyboard
// typing (e.g. "nino" for "niño") is accepted automatically.
function checkSpellingAnswer(input, target) {
  const normInput = normalizeEs(input);
  if (!normInput) return false;
  if (!target.includes("/")) {
    return normInput === normalizeEs(target);
  }
  const variants = target.split("/").map((piece) => normalizeEs(piece));
  const noSlash = normalizeEs(target.replace(/\//g, ""));
  return variants.includes(normInput) || normInput === normalizeEs(target) || normInput === noSlash;
}

function masteryTier(bestAccuracy) {
  if (bestAccuracy == null) return { label: "尚未挑戰", stars: 0, color: "var(--c-muted2)" };
  if (bestAccuracy >= 100) return { label: "精通", stars: 3, color: GOLD_TEXT };
  if (bestAccuracy >= 80) return { label: "熟練", stars: 3, color: "var(--c-okText)" };
  if (bestAccuracy >= 50) return { label: "略熟", stars: 2, color: GOLD_TEXT };
  return { label: "尚未熟悉", stars: 1, color: "var(--c-errText)" };
}

// ---------------------------------------------------------------------------
// Pre-generated pronunciation audio.
//
// v4.4.0: instead of relying on whatever TTS voice the user's browser/OS
// happens to pick at runtime (unreliable — see CHANGELOG v4.3.1/v4.4.0),
// every word now has an actual pre-generated audio file (espeak-ng,
// offline, rule-based Spanish phonemes — guaranteed to actually be
// Spanish, even if it sounds a bit synthetic/robotic rather than a real
// native speaker). AUDIO_MAP maps each word's `es` text to its mp3
// filename under the `audio/` folder that ships next to this HTML file.
// If a word has no entry (e.g. newly added and audio not yet generated),
// speak() falls back to the browser's own SpeechSynthesis TTS below.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Text-to-speech voice selection.
//
// The browser's SpeechSynthesis API, if you only set `utterance.lang`,
// silently falls back to whatever "closest match" voice the OS/browser
// picks — on a machine whose system language is Chinese, that's often a
// multilingual engine voice that reads Spanish with a heavy Chinese accent
// instead of a proper native Spanish voice, even though a real es-ES/es-US
// voice is usually also installed and just wasn't chosen. We fix this by
// explicitly listing available voices, filtering to Spanish ones, and
// ranking them so a genuine native-sounding voice is picked instead of
// letting the browser default silently pick a bad one.
// ---------------------------------------------------------------------------
let cachedSpanishVoice = null;
let spanishVoiceResolved = false;

function scoreSpanishVoice(voice) {
  const lang = (voice.lang || "").toLowerCase();
  const name = (voice.name || "").toLowerCase();
  if (!lang.startsWith("es")) return -1;
  let score = 0;
  // Prefer Spain Spanish since the app's example sentences use vosotros etc.,
  // but any Spanish variant is far better than a non-Spanish fallback voice.
  if (lang === "es-es") score += 5;
  else if (lang.startsWith("es-")) score += 3;
  else score += 1;
  // Voices from major cloud TTS engines tend to sound native; local/compact
  // "eSpeak"-style engines tend to sound robotic or mispronounce Spanish.
  if (/google/.test(name)) score += 6;
  if (/microsoft/.test(name)) score += 5;
  if (/natural|neural|online|enhanced|premium|wavenet/.test(name)) score += 4;
  if (/compact|espeak|robot/.test(name)) score -= 4;
  if (voice.localService === false) score += 1; // cloud-backed voices are usually higher quality
  return score;
}

function pickBestSpanishVoice() {
  try {
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    const ranked = voices
      .map((v) => ({ v, score: scoreSpanishVoice(v) }))
      .filter((x) => x.score >= 0)
      .sort((a, b) => b.score - a.score);
    return ranked.length ? ranked[0].v : null;
  } catch (e) {
    return null;
  }
}

function refreshSpanishVoice() {
  const found = pickBestSpanishVoice();
  if (found) {
    cachedSpanishVoice = found;
    spanishVoiceResolved = true;
  }
}

if (typeof window !== "undefined" && window.speechSynthesis) {
  // Voice list often loads asynchronously (esp. Chrome) — try immediately
  // and again once the browser tells us the list is ready/changed.
  refreshSpanishVoice();
  window.speechSynthesis.onvoiceschanged = refreshSpanishVoice;
}

// ---------------------------------------------------------------------------
// Spaced-repetition helpers
// ---------------------------------------------------------------------------
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function addDaysStr(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// ---------------------------------------------------------------------------
// v4.9.0: check-in / streak / points helpers
// ---------------------------------------------------------------------------
// Monday-start day-of-week index (0 = Monday ... 6 = Sunday), used so "一整週
// 全勤" lines up with a normal calendar week rather than a rolling 7-day
// window (confirmed with the user — 日曆週一到週日).
function mondayIndex(dateStr) {
  const jsDay = new Date(`${dateStr}T00:00:00`).getDay(); // 0=Sun..6=Sat
  return (jsDay + 6) % 7;
}

// The Monday that starts dateStr's calendar week, as a "YYYY-MM-DD" string.
function weekStartStr(dateStr) {
  return addDaysStr(dateStr, -mondayIndex(dateStr));
}

// A stable key identifying a Mon–Sun week (just uses the Monday's date —
// simpler and just as unique as an ISO "YYYY-Wnn" label, no week-numbering
// edge cases to worry about at year boundaries).
function weekKeyFor(dateStr) {
  return weekStartStr(dateStr);
}

// All 7 "YYYY-MM-DD" dates (Monday..Sunday) of the week dateStr falls in.
function weekDates(dateStr) {
  const start = weekStartStr(dateStr);
  return Array.from({ length: 7 }, (_, i) => addDaysStr(start, i));
}

// Current consecutive-day streak. Counts backward from today if today is
// already checked in; otherwise counts backward from yesterday (a streak
// isn't considered "broken" just because today hasn't happened yet).
function computeStreak(checkins, today) {
  let cursor = checkins[today] ? today : addDaysStr(today, -1);
  let streak = 0;
  while (checkins[cursor]) {
    streak++;
    cursor = addDaysStr(cursor, -1);
  }
  return streak;
}

// v4.33.0: 歷史最高連續打卡天數(從打卡紀錄的日期算出最長的一段連續日期)
function computeBestStreak(checkins) {
  const days = Object.keys(checkins).filter((d) => checkins[d]).sort();
  let best = 0;
  let run = 0;
  let prev = null;
  days.forEach((d) => {
    run = prev && addDaysStr(prev, 1) === d ? run + 1 : 1;
    if (run > best) best = run;
    prev = d;
  });
  return best;
}

// v4.9.0 item④/⑤: point values, finalized with the user via AskUserQuestion
// on 2026-08-20 (see project doc for the derivation).
const POINTS_CHECKIN = 10;
const POINTS_STAGE_COMPLETE = 10;
const POINTS_FULL_WEEK_BONUS = 50;
// v4.22.0(合併回配對遊戲): 單字配對遊戲完成獎勵，沿用原本每日隨堂測驗
// (v4.20.0)的數字與定位——「比小關卡略高，反映混合複習的量」，小關卡是
// POINTS_STAGE_COMPLETE(10)。配對遊戲取代了每日隨堂測驗在地圖上的入口
// 位置，所以直接延續同一組數字，不重新調整。
const POINTS_MATCH_GAME = 15;
// v4.24.0: ser/estar 12 選 1 練習——一輪 10 題，每天第一次完成拿 10 點(之後
// 可以無限次重玩，只是不再給點數，避免刷點數解鎖章節)。
const POINTS_SER_ESTAR = 10;
const SER_ESTAR_ROUND = 10;
const SER_FORMS = ["soy", "eres", "es", "somos", "sois", "son"];
const ESTAR_FORMS = ["estoy", "estás", "está", "estamos", "estáis", "están"];
// v4.25.0: 冠詞練習——跟 ser/estar 練習同一套規則：一輪 10 題，每天第一次完成拿 10 點，
// 答錯的題目最後再出一次(補答不計分)。
const POINTS_ARTICLES = 10;
const ARTICLES_ROUND = 10;
// v4.26.0: 一致性練習(形容詞／指示詞／所有格／字尾省略／位置與意思)——跟冠詞練習
// 共用同一個「規則練習」畫面，規則一樣：一輪 10 題，每天第一次完成拿 10 點。
const POINTS_AGREE = 10;
const AGREE_ROUND = 10;
// v4.28.0: 反身動詞練習——同樣共用「規則練習」畫面，一輪 10 題，每天第一次完成拿 10 點。
const EXAM_CATS = { se: "ser / estar", articles: "冠詞", agree: "一致性", reflex: "反身動詞" };
const POINTS_EXAM = 20;
const EXAM_PER_GROUP = 5; // 綜合小考：四類題庫各抽 5 題，共 20 題
const POINTS_REFLEX = 10;
const REFLEX_ROUND = 10;
// 每場配對遊戲固定 8 組(16 張卡片)，選擇「固定 8 組」而非像 Duolingo demo
// 一樣的 5 組，理由是池子夠大時挑戰性更高。
const MATCH_PAIR_COUNT = 8;

// v4.19.0(改動F): replaces the old "accumulate points, auto-unlock at a
// cumulative threshold, points never spent" model (A1 ch5/6 + whole A2/B1/B2
// levels) with a flat per-chapter SPEND economy, finalized with the user via
// AskUserQuestion on 2026-08-27:
//   - one flat price for every chapter, every level (no per-level curve)
//   - applies uniformly to ALL FOUR levels (A1/A2/B1/B2), not just A1 — so
//     there's no more whole-level lock, only per-chapter locks
//   - each level's FIRST chapter (chapterIdx 0, words 1-100) is always free
//   - switching to this system relocks everything that was previously
//     unlocked via the old threshold (nothing carries over as "already
//     bought" — see unlockedChapters below), but existing point BALANCES
//     are preserved and can be spent under the new system
// Points are genuinely spent/deducted here — this is the first mechanic
// where that's true; every other point source before this was pure
// accumulation (see handleCheckin/performCheckin, POINTS_STAGE_COMPLETE).
const CHAPTER_UNLOCK_POINTS = 30;

function isChapterUnlocked(levelKey, chapterIdx, unlockedChapters) {
  if (chapterIdx === 0) return true;
  return !!unlockedChapters[`${levelKey}:${chapterIdx}`];
}

// Given an SRS record { day1Date, stepIndex, lastReviewDate? }, figure out whether a review is
// currently due. stepIndex points at the NEXT pending review in SRS_SCHEDULE
// (0 = Day 2, 1 = Day 3, 2 = Day 7, 3 = Day 14). Once stepIndex reaches
// SRS_SCHEDULE.length, the whole Day-1→Day-14 cycle for that record is done.
function stageReviewStatus(rec) {
  if (!rec) return { state: "new" };
  if (rec.stepIndex >= SRS_SCHEDULE.length) return { state: "done" };
  let dueDate = addDaysStr(rec.day1Date, SRS_SCHEDULE[rec.stepIndex]);
  // v4.44.0: 晚回來複習時，下一次從「實際複習那天」往後隔原本的間隔(1、4、7 天),
  // 不再一天內連續到期好幾次。準時複習的人日期不變(第 2、3、7、14 天)。
  // lastReviewDate 是 v4.44.0 新增欄位，舊進度沒有這個欄位就照原本的日期算。
  if (rec.stepIndex > 0 && rec.lastReviewDate) {
    const spaced = addDaysStr(rec.lastReviewDate, SRS_SCHEDULE[rec.stepIndex] - SRS_SCHEDULE[rec.stepIndex - 1]);
    if (spaced > dueDate) dueDate = spaced;
  }
  return { state: todayStr() >= dueDate ? "due" : "waiting", dueDate, stepIndex: rec.stepIndex };
}

// Same key scheme as stageProgKey (inside SpanishVocab) but usable for any
// mode/key combo, so we can look up SRS status for levels/themes/chapters
// other than the one currently on screen (e.g. to badge the A2 tab while
// looking at A1).
function progKeyFor(m, k, stageWords) {
  return `${m}:${k}:${stageWords.map((w) => w.es).join(",").slice(0, 40)}`;
}

function chunkArray(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

// v4.8.0: the three "pick the right option" question types. When the user
// has switched on "跳過聽力題" for this attempt, audio2zh is left out of the
// pool entirely so it's never generated in the first place (simpler and
// cheaper than generating then filtering it back out).
function optionTypesFor(skipListening) {
  return skipListening ? ["zh2es", "es2zh"] : ["zh2es", "es2zh", "audio2zh"];
}

// Picks ONE question type for a single word, honoring the same "spelling
// unlocks from the 3rd attempt onward, 40% chance" rule used for the base
// question set. Used both for the base per-word questions and for the
// same-session wrong-answer repeats (v4.8.0 item ⑨), so a repeated question
// isn't always forced into the exact same type as the one just missed.
function pickOneType(attemptNumber, skipListening) {
  if (attemptNumber >= 3 && Math.random() < 0.4) return "spelling";
  const types = optionTypesFor(skipListening);
  return shuffle(types)[0];
}

// v4.44.0: distractorSource 湊不滿 3 個錯誤選項時，從 backupSource 補(錯題本字少時用)。
// 中文意思相同的字不會同時出現，避免兩個選項都對。
function makeOptionQuestion(w, type, key, distractorSource, backupSource = []) {
  const distractors = [];
  const addFrom = (source) => {
    for (const x of shuffle(source)) {
      if (distractors.length >= 3) return;
      if ([w, ...distractors].some((y) => y.es === x.es || y.zh === x.zh)) continue;
      distractors.push(x);
    }
  };
  addFrom(distractorSource);
  if (distractors.length < 3) addFrom(backupSource);
  const options = shuffle([w, ...distractors]);
  return { type, word: w, options, key };
}

// v4.8.0: gender (el/la) question — options are just the two gender codes,
// not word objects, since there's nothing to pick a distractor word for.
// v4.39.0: 重音 a 開頭的陰性名詞，單數用 el(el agua),卡片標「陰性 el」、不出 el/la 二選一題(答案會誤導)。
// v4.42.0: 複合詞也要算(alma gemela、área de servicio、ama de casa),所以只看第一個字。
const EL_FEMININE = new Set(["agua", "asma", "águila", "arma", "álgebra", "área", "alma", "ama"]);
const takesElFeminine = (w) => w.gender === "f" && EL_FEMININE.has(w.es.split(" ")[0]);
// v4.43.0: 兩種冠詞都對的名詞，不出 el/la 二選一題(選哪個都不該算錯),卡片標「el / la」。
// 前三行指人、陽陰同形(el/la cantante);最後一行是陰陽性依地區而異的字(el/la azúcar)。
const BOTH_GENDERS = new Set([
  "albañil", "amante", "antagonista", "aprendiz", "asistente", "asistente virtual", "astronauta", "auxiliar de vuelo", "canciller", "cantante", "cliente", "comandante", "cómplice", "concursante", "corresponsal", "creyente", "culturista",
  "demandante", "dentista", "dependiente", "DJ", "electricista", "especialista", "extraterrestre", "fiel", "fiscal", "general", "gerente", "guía", "hindú", "juez", "maquinista", "médium",
  "peatón", "pediatra", "periodista", "piloto", "presidente", "protagonista", "recepcionista", "sacerdote", "soldado", "solista", "taxista", "terapeuta", "testigo", "vidente",
  "azúcar", "internet", "radio", "sartén", "terminal",
]);
const takesBothArticles = (w) => w.pos === "n." && BOTH_GENDERS.has(w.es);
// 只有名詞才有固定的陰陽性；形容詞(contento/contenta)跟著名詞變化，不考也不標。
const hasGenderQuestion = (w) => !!w.gender && w.pos === "n." && !takesElFeminine(w) && !takesBothArticles(w);
function makeGenderQuestion(w, key) {
  return { type: "gender", word: w, options: shuffle(["m", "f"]), key };
}

function makeQuestionFor(w, type, key, distractorSource, backupSource) {
  if (type === "spelling") return { type: "spelling", word: w, key };
  if (type === "gender") return makeGenderQuestion(w, key);
  return makeOptionQuestion(w, type, key, distractorSource, backupSource);
}

function buildQuestions(words, attemptNumber, fullPool, skipListening, backupSource) {
  // If this stage is too small to supply 3 wrong-answer options on its own
  // (e.g. a final stage left with only 1-2 words), pull distractors from the
  // whole level/theme word bank instead so the quiz always has real choices.
  const distractorSource = fullPool && fullPool.length > words.length ? fullPool : words;
  const allowedTypes = optionTypesFor(skipListening);
  const useSpelling = attemptNumber >= 3;

  // Each word is tested TWICE per quiz (so a 10-word stage produces 20
  // questions total). The two occurrences for the same word always get
  // different question types (never the same type twice in a row for that
  // word), then the full question list is shuffled so the two occurrences
  // of a word don't reliably land next to each other or in a fixed order.
  const questions = [];
  words.forEach((w, wi) => {
    let types;
    if (useSpelling && Math.random() < 0.4) {
      types = ["spelling", shuffle(allowedTypes)[0]];
    } else {
      types = shuffle(allowedTypes).slice(0, 2);
    }
    types.forEach((type, occurrence) => {
      const key = `${w.es}-${wi}-${occurrence}`;
      questions.push(makeQuestionFor(w, type, key, distractorSource, backupSource));
    });
  });

  // v4.8.0 item ⑦: one extra gender (el/la) question per gendered word in
  // this stage, added ON TOP of the 20 base questions above (words with no
  // gender — verbs, adverbs, etc. — are simply skipped, they contribute 0).
  words.forEach((w, wi) => {
    if (!hasGenderQuestion(w)) return;
    questions.push(makeGenderQuestion(w, `gender-${w.es}-${wi}`));
  });

  return shuffle(questions);
}

// v4.8.0 item ⑧: a word is worth teaching a plural form for only if it's a
// noun that actually carries a `plural` field — nouns the data already marks
// as "通常不用複數" (rigor, pragmatismo, ...) were authored WITHOUT a plural
// field for exactly this reason, so filtering on `w.plural` truthiness alone
// is enough; no need to also parse `note` text.
const PLURAL_SUBSTAGE_MIN_WORDS = 4;
function pluralEligibleWords(words) {
  return words.filter((w) => w.pos === "n." && w.plural);
}

// One multiple-choice question per plural-eligible word: shown the singular
// form, pick its correct plural among 3 distractor plurals from other
// plural-eligible words in the same stage. Plus (v4.17.0 item ②) one spelling
// question per word asking the learner to type out the plural form directly —
// this is a standalone supplementary drill (not part of the main SRS/mistake-
// book cycle), so it's intentionally simple: 2 questions per word, no repeats.
function buildPluralQuestions(words) {
  const eligible = pluralEligibleWords(words);
  const choiceQuestions = eligible.map((w, wi) => {
    const distractorPool = eligible.filter((x) => x.es !== w.es);
    const distractors = shuffle(distractorPool).slice(0, 3);
    const options = shuffle([w, ...distractors]);
    return { type: "pluralChoice", word: w, options, key: `plural-${w.es}-${wi}` };
  });
  const spellingQuestions = eligible.map((w, wi) => ({
    type: "pluralSpelling",
    word: w,
    key: `pluralspell-${w.es}-${wi}`,
  }));
  return shuffle([...choiceQuestions, ...spellingQuestions]);
}

// ===========================================================================
// Inline icon wrappers already imported from lucide-react
// ===========================================================================

// ===========================================================================
// v4.27.0: 配色主題(在「關於本 App」頁切換)。
//
// 介面主體色全部改成 CSS 變數 var(--c-角色名),由 applyColorTheme() 寫到 <html> 上。
// 「原本米色」保留每個角色原來的色碼，看起來跟改版前完全一樣；其他主題只要給
// 7 個基本色(bg/surface/text/muted/primary/accent/onPrimary),其餘角色用 mixHex()
// 依比例混出來。分級/主題分類色、答對綠/答錯紅不跟著換，維持原本意義。
// 新增主題：在 COLOR_THEME_LIST 加一筆即可。選擇存在 localStorage 的
// COLOR_THEME_KEY(獨立於學習進度，清進度不會清掉配色)。
// ===========================================================================
const COLOR_THEME_KEY = "esVocabApp.colorTheme";
const COLOR_THEME_BG_KEY = "esVocabApp.colorThemeBg"; // index.html 開頁時先塗底色，避免閃一下米色

function mixHex(a, b, t) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function hexLuminance(h) {
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrastRatio(a, b) {
  const [x, y] = [hexLuminance(a), hexLuminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}
// 把 color 往 toward 方向加深，直到在 bg 上對比 ≥ min(WCAG AA 4.5)
function ensureContrast(color, bg, toward, min = 4.5) {
  let t = 0;
  let c = color;
  while (contrastRatio(c, bg) < min && t < 1) {
    t += 0.05;
    c = mixHex(color, toward, t);
  }
  return c;
}

// v4.39.0: 原本米色的次要字、淡字、主色按鈕字在 v4.38 以前對比不足(1.8~3.9:1),
// 這裡改成開頁時自動加深到 WCAG AA(一般字 4.5:1,鎖住/裝飾用 3:1)。
const ORIG_TEXT = "#3A2E1F";
// v4.43.0: 練習解析框「答對」的底色與框內綠字。底色原本寫死淺綠，深色配色的字也是淺色，疊在一起看不見。
// 深色配色改用深綠底；淺色配色底色不變。okText 在答對、答錯兩種底色上都要讀得到。
// v4.45.0: okText 也要在頁面底色、卡片底色上讀得到(填空題答對後的綠色答案字)。新增紅字 errText 與淡紅底 errBg，
// 規則相同：深色配色把紅字調亮，淺色配色把紅字加深。
const ERR_RED = "#C0392B";
function okRoles(bg, surface, text, wrongBg, dark) {
  const readable = (color, bgs) => bgs.reduce((c, b) => ensureContrast(c, b, text, 4.5), color);
  const okBg = dark ? mixHex(surface, "#7D9471", 0.28) : "#E3EEE1";
  const errBg = dark ? mixHex(surface, ERR_RED, 0.28) : "#F5D9D4";
  return { okBg, okText: readable("#5B7F5A", [okBg, wrongBg, bg, surface]), errBg, errText: readable(ERR_RED, [errBg, bg, surface]) };
}
// v4.45.0: 答對的實心綠底。原本 #7D9471 配白字只有 3.3:1，加深後配白字 ≥4.5:1，九組配色共用。
const OK_FILL = "#557254";
const OK_LINE = "#41593F";
const ORIGINAL_ROLES = {
  bg: "#FDF6EC", surface: "#F9F1E6", surface2: "#EFE6D0", soft: "#F4E9DC", soft2: "#F3E7D6",
  line: "#ECDFCA", line2: "#E9DFC4", line3: "#E0CFB4", border: "#D8CBA8", dashed: "#B7A688",
  ink: "#3A2E1F", ink2: "#5C4E3A", ink3: "#6B5B3E", muted: ensureContrast("#8A7A5E", "#F9F1E6", ORIG_TEXT, 4.6), muted2: ensureContrast("#A99B85", "#F9F1E6", ORIG_TEXT, 4.6), faint: ensureContrast("#C9B89E", "#F9F1E6", ORIG_TEXT, 4.5),
  onInk: "#F5EFE0", onFill: "#2B2116", gold: "#8A6A1E",
  primary: "#E07A5F", primaryText: ensureContrast("#B5674F", "#F9F1E6", ORIG_TEXT, 4.6), primaryDeep: ensureContrast("#B85C2E", "#F9F1E6", ORIG_TEXT, 4.6),
  primaryTint: "#FBEDE3", primaryTint2: "#FBEFE4", primaryLight: "#F5E0D0", primaryLine: "#F0C4A8",
  // v4.33.0: 內容色塊(圖書館/學習歷程)。blk1~4 是色條，blk1Bg~blk4Bg 是對應的淡底色
  blk1: "#E07A5F", blk2: "#7D9471", blk3: "#C49A3C", blk4: "#5C86A3",
  blk1Bg: "#FAE6DC", blk2Bg: "#E8EDE1", blk3Bg: "#F5EAD0", blk4Bg: "#E1EAF0",
  blk1Text: ensureContrast("#B85C2E", "#FAE6DC", ORIG_TEXT, 4.6), blk2Text: ensureContrast("#4F7A52", "#E8EDE1", ORIG_TEXT, 4.6), blk3Text: ensureContrast("#8A6A1E", "#F5EAD0", ORIG_TEXT, 4.6), blk4Text: ensureContrast("#3E6E8E", "#E1EAF0", ORIG_TEXT, 4.6),
  blkLine: "transparent", blkBar: "5px",
  blk1On: pickOn("#FFFFFF", "#E07A5F", "#3A2E1F"), blk2On: pickOn("#FFFFFF", "#7D9471", "#3A2E1F"),
  blk3On: pickOn("#FFFFFF", "#C49A3C", "#3A2E1F"), blk4On: pickOn("#FFFFFF", "#5C86A3", "#3A2E1F"),
  blk1Btn: "#E07A5F", blk2Btn: "#7D9471", blk3Btn: "#C49A3C", blk4Btn: "#5C86A3",
  ...okRoles("#FDF6EC", "#F9F1E6", ORIG_TEXT, "#F5E0D0", false),
};

// 在 bg 上挑對比最高的字色：優先用指定色，不夠 4.5 就改用白或文字色
function pickOn(pref, fill, text) {
  if (contrastRatio(pref, fill) >= 4.5) return pref;
  const cands = ["#FFFFFF", text, "#111111"];
  return cands.sort((a, b) => contrastRatio(b, fill) - contrastRatio(a, fill))[0];
}

function deriveRoles({ bg, surface, raised, text, muted, primary, accent, onPrimary, blocks, onMin }) {
  const mix = mixHex;
  const dark = hexLuminance(bg) < 0.2;
  // 灰色系(框線、虛線圈、次要字)在 v4.34.0 加深：框線比例拉高，次要字保證對比
  const m2 = ensureContrast(ensureContrast(mix(muted, bg, 0.12), bg, text, 4.5), surface, text, 4.5);
  return {
    dark,
    bg, surface,
    surface2: mix(surface, text, 0.1), soft: mix(bg, primary, 0.13), soft2: mix(bg, accent, 0.2),
    line: mix(surface, text, 0.17), line2: mix(surface, text, 0.2), line3: mix(surface, text, 0.25),
    border: mix(surface, text, 0.32), dashed: mix(surface, text, 0.5),
    ink: text, ink2: mix(text, muted, 0.3), ink3: mix(text, muted, 0.45),
    muted: ensureContrast(ensureContrast(muted, bg, text, 5), surface, text, 4.5), muted2: m2, faint: ensureContrast(ensureContrast(mix(muted, bg, 0.35), bg, text, 4.5), surface, text, 4.5),
    // 放在 ink(文字色)底上的字：深色主題 ink 是亮色，所以要用深的 bg
    onInk: dark ? bg : mix(surface, "#FFFFFF", 0.5), onFill: pickOn(onPrimary, primary, text),
    gold: ensureContrast(dark ? "#E0B45A" : "#8A6A1E", surface, text, 4.5),
    primary,
    primaryText: ensureContrast(mix(primary, text, 0.2), bg, text),
    primaryDeep: ensureContrast(mix(primary, text, 0.3), surface, text),
    primaryTint: mix(surface, primary, 0.17), primaryTint2: mix(surface, primary, 0.2),
    primaryLight: mix(surface, primary, 0.28), primaryLine: mix(surface, primary, 0.5),
    ...blockRoles(surface, text, primary, dark, blocks, raised, onMin),
    ...okRoles(bg, surface, text, mix(surface, primary, 0.28), dark),
  };
}

// 四個內容色塊(圖書館、學習歷程):以主色為第一塊，其餘三塊把色相各轉 95°,
// 飽和度與明度固定在好讀的範圍，四塊一眼分得開。淡底色是卡片色混入色條色，
// blkNText 是「在淡底色上對比夠」的深色版，用在數字與標題。
function hexToHsl(h) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  const l = (mx + mn) / 2;
  let hh = 0, ss = 0;
  if (mx !== mn) {
    const d = mx - mn;
    ss = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    hh *= 60;
  }
  return [hh, ss, l];
}
function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return "#" + [f(0), f(8), f(4)].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function blockRoles(surface, text, primary, dark, blocks, raised, onMin) {
  let bars = blocks;
  if (!bars) {
    // 沒指定色塊顏色時：以主色為第一塊，鄰近色相(±30°、+60°)為其餘三塊
    const [h, s0] = hexToHsl(primary);
    const s = Math.min(0.55, Math.max(0.4, s0));
    const l = dark ? 0.62 : 0.43;
    bars = [primary, hslToHex(h - 30, s, l), hslToHex(h + 30, s, l), hslToHex(h + 60, s, l)];
  }
  // 淺色主題：色塊底是卡片色混入一點色條色。深色主題：四塊共用同一個「raised」底色，
  // 只靠左邊細色條與標題字顏色區分，質感比較精緻、不花。
  const o = { blkLine: dark ? mixHex(surface, text, 0.17) : "transparent", blkBar: dark ? "3px" : "5px" };
  const darkBase = raised || mixHex(surface, text, 0.08);
  bars.forEach((c, i) => {
    const bgc = dark ? darkBase : mixHex(surface, c, 0.2);
    o[`blk${i + 1}`] = c;
    o[`blk${i + 1}Bg`] = bgc;
    o[`blk${i + 1}Text`] = ensureContrast(c, bgc, text, 4.5);
    // v4.38.0: 淺色主題的色塊按鈕，白字對比 ≥2.4 就用白字(原本要 4.5 才用白字，結果很多綠色、棕色底配黑字不清楚);
    // 深色主題維持原判斷。onMin 可由單一主題覆寫(老虎與苔原維持舊判斷)。
    const need = onMin != null ? onMin : dark ? 4.5 : 2.4;
    o[`blk${i + 1}On`] = contrastRatio("#FFFFFF", c) >= need ? "#FFFFFF" : pickOn("#FFFFFF", c, text);
    // v4.40.0: 淺色主題用白字的色塊按鈕,按鈕底色加深到白字對比 ≥4.5(薄霧綠、憂鬱植物藍、西部風格原本只有 2.5~3.8)。
    // 左色條與標題維持原色;老虎與苔原(onMin)與深色主題不變。
    // v4.41.0: 老虎與苔原(深色字)也一樣:按鈕底色往反方向調亮,直到深色字對比 ≥4.5。
    const on = o[`blk${i + 1}On`];
    o[`blk${i + 1}Btn`] = dark ? c : on === "#FFFFFF" ? ensureContrast(c, "#FFFFFF", text, 4.5) : ensureContrast(c, on, "#FFFFFF", 4.5);
  });
  return o;
}

const COLOR_THEME_LIST = [
  { key: "original", name: "原本米色", mood: "溫暖", roles: { ...ORIGINAL_ROLES, dark: false } },
  { key: "botanical", name: "憂鬱植物藍", mood: "沉靜", roles: deriveRoles({ bg: "#E8EEEE", surface: "#F6F8F8", text: "#283C43", muted: "#5C6C71", primary: "#1D6C98", accent: "#89B8CD", onPrimary: "#FFFFFF" , blocks: ["#1D6C98", "#5B6FB0", "#3E8F95", "#7A8FA3"]}) },
  { key: "mist", name: "薄霧綠", mood: "清新", roles: deriveRoles({ bg: "#D0EBE0", surface: "#ECF7F3", text: "#0E3E1E", muted: "#436D53", primary: ensureContrast("#008C6A", "#FFFFFF", "#0E3E1E", 4.5), accent: "#7AC4AD", onPrimary: "#FFFFFF" , blocks: ["#008C6A", "#2FB5B0", "#8CC152", "#5AA7D6"]}) },
  { key: "retro", name: "復古紅藍", mood: "復古", roles: deriveRoles({ bg: "#F9E6DA", surface: "#FDF5F0", text: "#2C3F2C", muted: "#606A59", primary: "#D03642", accent: "#314A8C", onPrimary: "#FFFFFF" , blocks: ["#D03642", "#D9A02E", "#2F7A78", "#3F4F8C"]}) },
  { key: "raspberry", name: "覆盆莓塔", mood: "甜點", roles: deriveRoles({ bg: "#E9E2BA", surface: "#F5F1DA", text: "#3B3857", muted: "#6F6A70", primary: "#9C1A28", accent: "#747AA8", onPrimary: "#FFFFFF" , blocks: ["#9C1A28", "#3F55B0", "#E0A81A", "#7B4FA8"]}) },
  { key: "western", name: "西部風格", mood: "質樸", roles: deriveRoles({ bg: "#EAE8E0", surface: "#F7F6F3", text: "#35140D", muted: "#77625A", primary: "#A46843", accent: "#BE8E63", onPrimary: "#FFFFFF" , blocks: ["#A46843", "#8E8A72", "#C48F5A", "#6E4630"]}) },
  { key: "tundra", name: "老虎與苔原", mood: "溫柔", roles: deriveRoles({ bg: "#EFDDBE", surface: "#F9F0DE", text: "#614322", muted: "#7F623F", primary: "#6D8DB7", accent: "#9FA2AC", onPrimary: "#FFFFFF" , blocks: ["#6D8DB7", "#B8883A", "#A16F39", "#8A8D99"], onMin: 4.5}) },
  { key: "inkgold", name: "墨藍金箔", mood: "典雅", roles: deriveRoles({ bg: "#0F1B2D", surface: "#172A44", text: "#F3EEE2", muted: "#9AA6B8", primary: "#E0B45A", accent: "#E86A4F", onPrimary: "#0F1B2D" , raised: "#22385A", blocks: ["#E0B45A", "#9AA6B8", "#E86A4F", "#C9B58A"]}) },
  { key: "harbor", name: "地中海的船舶", mood: "深邃", roles: deriveRoles({ bg: "#0A142A", surface: "#1B2439", text: "#FEE2BF", muted: "#9C9083", primary: "#57CAEA", accent: "#395B7E", onPrimary: "#0A142A" , raised: "#2C3548", blocks: ["#57CAEA", "#FCB65E", "#6F9FC8", "#D9BE9A"]}) },
];

function applyColorTheme(key) {
  const theme = COLOR_THEME_LIST.find((t) => t.key === key) || COLOR_THEME_LIST[0];
  const root = document.documentElement;
  Object.entries(theme.roles).forEach(([role, value]) => root.style.setProperty(`--c-${role}`, value));
  document.body && (document.body.style.background = theme.roles.bg);
  root.style.colorScheme = theme.roles.dark ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme.roles.bg);
  try {
    localStorage.setItem(COLOR_THEME_KEY, theme.key);
    localStorage.setItem(COLOR_THEME_BG_KEY, theme.roles.bg);
  } catch (e) {}
  return theme.key;
}
function savedColorThemeKey() {
  try {
    return localStorage.getItem(COLOR_THEME_KEY) || "original";
  } catch (e) {
    return "original";
  }
}
// 腳本一載入就先套用，React 畫面出來時顏色已經是對的。
if (typeof document !== "undefined") applyColorTheme(savedColorThemeKey());

// 目前停在瀏覽器紀錄的第幾層(0 = 首頁)
const historyDepth = () => (window.history.state && window.history.state.appDepth) || 0;

function SpanishVocab() {
  // v4.29.0: 字型改為自託管(fonts/fonts.css,由 index.html 載入),不再從 Google Fonts 載入，
  // 使用者的 IP 不會被傳給第三方，離線也能正常顯示。

  const [mode, setMode] = useState("level");
  const [level, setLevel] = useState("A1");
  const [theme, setTheme] = useState("pronombres");
  const [chapterIdx, setChapterIdx] = useState(0);
  const [screen, setScreen] = useState("map"); // map | lesson | quiz | result | info | library | pronounLab
  // v4.21.0: 圖書館內部的分類導覽。null = 顯示 pill 分類列表；有值時顯示該
  // 分類的內容頁(整頁切換，不是原地展開)。刻意跟 screen 分開管理，這樣
  // library 畫面本身還是走同一個 screen==="library" 分支，只是內部多一層。
  const [libraryTopic, setLibraryTopic] = useState(null);
  const [activeStage, setActiveStage] = useState(null); // { key, words, stageLabel, kind }
  const [pluralPopup, setPluralPopup] = useState(null); // word object or null
  const [quizState, setQuizState] = useState(null);
  const [resultData, setResultData] = useState(null);
  const [changelogOpen, setChangelogOpen] = useState(false);
  // v4.8.0 item ⑩: "skip listening questions" toggle. Deliberately plain
  // component state, NOT persisted to localStorage — it's scoped to
  // whatever stage-attempt the user is currently on, resets every time they
  // enter a stage fresh (see enterStage/enterMistakeReview below).
  const [skipListening, setSkipListening] = useState(false);

  // v4.22.0(合併回配對遊戲): 單字配對遊戲的畫面狀態，完全獨立於
  // quizState(配對是格狀點選 UI，不是線性一題一題作答，共用同一個 state
  // 形狀沒有意義)。不持久化到 localStorage——中途離開就視同放棄，回地圖
  // 後 matchState 直接歸 null，下次點入口重新抽一輪新的字。
  const [matchState, setMatchState] = useState(null);

  // -----------------------------------------------------------------------
  // Persisted state: quiz progress, spaced-repetition schedule, mistake book.
  // Stored in this browser's localStorage only (no server/sync) so progress
  // survives closing the tab / reopening the app, but is lost if the user
  // clears browser data or switches devices/browsers.
  // -----------------------------------------------------------------------
  // v4.44.0: 今天的日期。App 開著過午夜，或隔天從背景切回來時會更新，
  // 讓「該複習了」、錯題本、打卡、每日遊戲跟著換日，不用關掉重開。
  const [today, setToday] = useState(todayStr);
  useEffect(() => {
    const refresh = () => setToday(todayStr());
    const timer = setInterval(refresh, 30000);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  const [savedState] = useState(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  });
  const [progress, setProgress] = useState(savedState.progress || {}); // stageKey -> { plays, bestAccuracy, lastAccuracy }
  const [srs, setSrs] = useState(savedState.srs || {}); // stageKey -> { day1Date, stepIndex }
  const [mistakes, setMistakes] = useState(savedState.mistakes || {}); // es -> { word, sourceLabel, day1Date, stepIndex, cycles }
  // v4.9.0: daily check-in calendar + points + level/chapter unlocking.
  // checkins: "YYYY-MM-DD" -> true (a day the user tapped 打卡 on).
  // points: running total — v4.19.0(改動F) onward this CAN decrease, spent on
  // unlocking chapters (see CHAPTER_UNLOCK_POINTS above).
  // bonusWeeks: isoWeekKey (e.g. "2026-W34") -> true, marks a Mon–Sun week
  // that has already paid out its +50 全勤 bonus, so it can't be re-awarded
  // if the check-in screen is revisited after the week is already complete.
  const [checkins, setCheckins] = useState(savedState.checkins || {});
  const [points, setPoints] = useState(savedState.points || 0);
  const [bonusWeeks, setBonusWeeks] = useState(savedState.bonusWeeks || {});
  // v4.19.0(改動F): "${level}:${chapterIdx}" -> true, chapters bought with
  // points. Deliberately a brand-new field with no migration from the old
  // threshold system — see CHAPTER_UNLOCK_POINTS comment above (the user
  // confirmed everything should relock, point balances carry over as-is).
  const [unlockedChapters, setUnlockedChapters] = useState(savedState.unlockedChapters || {});
  const [unlockMessage, setUnlockMessage] = useState(null);
  // v4.19.0(改動F): set to { levelKey, chapterIdx, range } when a locked
  // chapter tile is tapped, showing a confirm popup (buy now / not enough
  // points yet). Replaces the old passive-only "還差 X 點" toast for
  // chapters specifically (unlockMessage above still exists but is no
  // longer used by chapter taps — kept only in case a future lock is added
  // elsewhere that wants the simple transient-toast pattern).
  const [chapterUnlockPrompt, setChapterUnlockPrompt] = useState(null);
  // v4.20.0(改動H1): "YYYY-MM-DD" of the last completed daily quiz, or null.
  // Persisted so "once per day" survives a page reload, same pattern as
  // checkins/bonusWeeks below.
  // v4.22.0(合併回配對遊戲): 沿用原 dailyQuizDate 的持久化模式，但改記
  // 「配對遊戲」今天玩過沒有——同樣是「每天限一次、拿一次點數」的入口，
  // 存進同一個 localStorage 物件。
  const [matchGameDate, setMatchGameDate] = useState(savedState.matchGameDate || null);
  // v4.24.0: ser/estar 練習——serEstarDate 存進 localStorage(判斷今天拿過點數沒);
  // seState 是一輪練習的暫存狀態，不存檔。
  const [serEstarDate, setSerEstarDate] = useState(savedState.serEstarDate || null);
  const [seState, setSeState] = useState(null); // { queue, qIndex, firstTry, selected, showFeedback, earned }
  // v4.25.0: 冠詞練習——articlesDate 存進 localStorage(判斷今天拿過點數沒);artState 不存檔。
  const [articlesDate, setArticlesDate] = useState(savedState.articlesDate || null);
  // v4.26.0: artState 改成「規則練習」共用狀態，多一個 kind 欄位("articles" | "agree")
  // 決定用哪個題庫；冠詞練習和一致性練習共用同一個畫面。
  const [artState, setArtState] = useState(null);
  // v4.27.0: 配色主題(只影響外觀，存在獨立的 localStorage key)
  const [colorTheme, setColorTheme] = useState(savedColorThemeKey); // { kind, queue, qIndex, firstTry, selected, showFeedback, earned, results }
  // v4.26.0: 一致性練習——agreeDate 存進 localStorage(判斷今天拿過點數沒)。
  const [agreeDate, setAgreeDate] = useState(savedState.agreeDate || null);
  // v4.28.0: 反身動詞練習——reflexDate 存進 localStorage(判斷今天拿過點數沒)。
  const [reflexDate, setReflexDate] = useState(savedState.reflexDate || null);
  const [examDate, setExamDate] = useState(savedState.examDate || null); // v4.36.0 綜合小考今天拿過點數沒
  // v4.33.0: 各遊戲「完整玩完一輪」的累計次數(學習歷程用),從這個版本開始累積。
  const [gamePlays, setGamePlays] = useState(savedState.gamePlays || {});
  const bumpPlay = (k) => setGamePlays((p) => ({ ...p, [k]: (p[k] || 0) + 1 }));

  // ---------------------------------------------------------------------
  // v4.20.0(改動H2): 代名詞變化練習模組專用 state。刻意完全獨立於上面的
  // quizState/activeStage/progress/srs——不寫入 localStorage、不接 SRS、
  // 不算分數點數，是純練習性質的獨立畫面，壞了也不會牽連主要測驗引擎。
  // ---------------------------------------------------------------------
  const [labStep, setLabStep] = useState("pick"); // pick | tier1 | tier2 | tier3
  const [labVerb, setLabVerb] = useState(null);
  const [labTier, setLabTier] = useState(1);
  const [labT1, setLabT1] = useState(null); // { questions, qIndex, correct, selectedIndex, showFeedback }
  const [labTableAnswers, setLabTableAnswers] = useState({});
  const [labTableChecked, setLabTableChecked] = useState(false);
  const [labQwAnswers, setLabQwAnswers] = useState({});
  const [labQwChecked, setLabQwChecked] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify({ progress, srs, mistakes, checkins, points, bonusWeeks, unlockedChapters, matchGameDate, serEstarDate, articlesDate, agreeDate, reflexDate, examDate, gamePlays })
      );
    } catch (e) {
      /* localStorage unavailable (private mode / storage full) — progress just won't persist */
    }
  }, [progress, srs, mistakes, checkins, points, bonusWeeks, unlockedChapters, matchGameDate, serEstarDate, articlesDate, agreeDate, reflexDate, examDate, gamePlays]);

  // v4.29.0: 進度匯出／匯入(說明頁「💾 資料儲存」使用)
  const [importPreview, setImportPreview] = useState(null); // { data, exportedAt, appVersion } | null
  const [transferMsg, setTransferMsg] = useState(null); // { kind: "ok" | "error", text }

  const currentSaveData = () => ({ progress, srs, mistakes, checkins, points, bonusWeeks, unlockedChapters, matchGameDate, serEstarDate, articlesDate, agreeDate, reflexDate, examDate, gamePlays });

  const applySaveData = (d) => {
    setProgress(d.progress);
    setSrs(d.srs);
    setMistakes(d.mistakes);
    setCheckins(d.checkins);
    setPoints(d.points);
    setBonusWeeks(d.bonusWeeks);
    setUnlockedChapters(d.unlockedChapters);
    setMatchGameDate(d.matchGameDate);
    setSerEstarDate(d.serEstarDate);
    setArticlesDate(d.articlesDate);
    setAgreeDate(d.agreeDate);
    setReflexDate(d.reflexDate);
    setExamDate(d.examDate || null);
    setGamePlays(d.gamePlays || {});
  };

  const backupCurrentProgress = () => {
    try {
      localStorage.setItem(BACKUP_STORAGE_KEY, JSON.stringify({ app: PROGRESS_FILE_APP, savedAt: new Date().toISOString(), data: currentSaveData() }));
    } catch (e) {
      /* 空間不足就算了，不阻擋匯入 */
    }
  };

  const readBackup = () => {
    try {
      const raw = localStorage.getItem(BACKUP_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const clean = validateProgressFile(parsed);
      return clean ? { data: clean, savedAt: parsed.savedAt || null } : null;
    } catch (e) {
      return null;
    }
  };

  const exportProgress = () => {
    try {
      const payload = { app: PROGRESS_FILE_APP, schema: 1, exportedAt: new Date().toISOString(), appVersion: APP_VERSION, data: currentSaveData() };
      const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `spanish-vocab-progress-${todayStr()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      setTransferMsg({ kind: "ok", text: "已匯出。檔案會存在手機的「下載」資料夾，請保存好。" });
    } catch (e) {
      setTransferMsg({ kind: "error", text: "匯出失敗，請稍後再試。" });
    }
  };

  const handleImportFile = (ev) => {
    const file = ev.target.files && ev.target.files[0];
    ev.target.value = "";
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setImportPreview(null);
      setTransferMsg({ kind: "error", text: "這個檔案太大，不像是進度檔，沒有做任何變更。" });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const clean = validateProgressFile(parsed);
        if (!clean) throw new Error("invalid");
        setImportPreview({ data: clean, exportedAt: parsed.exportedAt || null, appVersion: parsed.appVersion || null });
        setTransferMsg(null);
      } catch (e) {
        setImportPreview(null);
        setTransferMsg({ kind: "error", text: "這個檔案不是有效的進度檔，沒有做任何變更。" });
      }
    };
    reader.onerror = () => {
      setImportPreview(null);
      setTransferMsg({ kind: "error", text: "讀取檔案失敗，沒有做任何變更。" });
    };
    reader.readAsText(file);
  };

  const confirmImport = () => {
    if (!importPreview) return;
    backupCurrentProgress();
    applySaveData(importPreview.data);
    setImportPreview(null);
    setTransferMsg({ kind: "ok", text: "匯入完成!匯入前的進度已自動備份在這台裝置上，需要的話可以還原。" });
  };

  const restoreBackup = () => {
    const b = readBackup();
    if (!b) {
      setTransferMsg({ kind: "error", text: "找不到可還原的備份。" });
      return;
    }
    backupCurrentProgress();
    applySaveData(b.data);
    setTransferMsg({ kind: "ok", text: "已還原到匯入之前的進度。" });
  };

  // Transient "還差 X 點解鎖" banner shown when tapping a locked level/chapter.
  // Auto-dismisses so it doesn't require an extra tap to clear.
  useEffect(() => {
    if (!unlockMessage) return;
    const t = setTimeout(() => setUnlockMessage(null), 2600);
    return () => clearTimeout(t);
  }, [unlockMessage]);

  const activeKey = mode === "level" ? level : mode === "theme" ? theme : "mistake";
  // v4.39.0: 分級/主題分類色依目前配色調整——淺色主題保證文字對比 ≥4.5,
  // 深色主題改用「深底＋亮色字」，不再出現淺綠色塊(A1 圓圈、單字 1-100)。
  const themeRoles = (COLOR_THEME_LIST.find((t) => t.key === colorTheme) || COLOR_THEME_LIST[0]).roles;
  const tintCat = (ci) => {
    if (!ci || !/^#[0-9A-Fa-f]{6}$/.test(ci.color || "") || !/^#[0-9A-Fa-f]{6}$/.test(ci.light || "")) return ci;
    if (themeRoles.dark) {
      const light = mixHex(themeRoles.surface, ci.color, 0.22);
      return { ...ci, light, color: ensureContrast(ensureContrast(ci.color, light, "#FFFFFF", 4.5), themeRoles.surface, "#FFFFFF", 4.5) };
    }
    return { ...ci, color: ensureContrast(ensureContrast(ci.color, ci.light, themeRoles.ink, 4.5), themeRoles.surface, themeRoles.ink, 4.5) };
  };
  const info = tintCat(mode === "level" ? LEVEL_INFO[level] : mode === "theme" ? THEME_INFO[theme] : MISTAKE_INFO);
  // v4.45.0: 「該複習了」的紅字疊在各分類的淡底色上，依底色調到讀得清楚
  const dueText = /^#/.test(info?.light || "") ? ensureContrast(themeRoles.errText, info.light, themeRoles.ink, 4.5) : "var(--c-errText)";
  const mistakeInfo = tintCat(MISTAKE_INFO);
  const bank = mode === "level" ? WORD_BANK[level] : mode === "theme" ? THEME_BANK[theme] : [];
  const stages = useMemo(
    () => (mode === "theme" ? chunkStagesForTheme(theme, bank) : chunkStages(bank)),
    [bank, mode, theme]
  );
  const chapters = useMemo(() => chunkChapters(stages), [stages]);
  const currentChapter = chapters[Math.min(chapterIdx, chapters.length - 1)] || chapters[0];
  // v4.39.0: 地圖上「下一關」——目前章節第一個還沒玩過的關卡，用主色凸顯，第一次打開就知道從哪開始。
  const nextLocalIdx = (currentChapter?.stages || []).findIndex((st) => !progress[progKeyFor(mode, activeKey, st.words)]);
  const nothingPlayedYet = Object.keys(progress).length === 0;

  // -----------------------------------------------------------------------
  // "Any due review inside here?" indicators for upper-level navigation
  // (level tabs / theme tabs / chapter tabs), so the user can see there's
  // something due without having to drill into every stage tile first.
  // -----------------------------------------------------------------------
  const levelDueMap = useMemo(() => {
    const map = {};
    LEVELS.forEach((l) => {
      const lStages = chunkStages(WORD_BANK[l] || []);
      map[l] = lStages.some((s) => stageReviewStatus(srs[progKeyFor("level", l, s.words)]).state === "due");
    });
    return map;
  }, [srs, today]);

  const themeDueMap = useMemo(() => {
    const map = {};
    THEMES.forEach((t) => {
      const tStages = chunkStagesForTheme(t, THEME_BANK[t] || []);
      map[t] = tStages.some((s) => stageReviewStatus(srs[progKeyFor("theme", t, s.words)]).state === "due");
    });
    return map;
  }, [srs, today]);

  const chapterDueMap = useMemo(() => {
    const map = {};
    chapters.forEach((c) => {
      map[c.index] = c.stages.some((s) => stageReviewStatus(srs[progKeyFor(mode, activeKey, s.words)]).state === "due");
    });
    return map;
  }, [chapters, srs, mode, activeKey, today]);

  // -----------------------------------------------------------------------
  // Mistake-book derived data
  // -----------------------------------------------------------------------
  const mistakeList = useMemo(
    () => Object.entries(mistakes).map(([es, rec]) => ({ es, ...rec })),
    [mistakes]
  );
  const dueMistakeList = useMemo(
    () => mistakeList.filter((m) => stageReviewStatus(m).state === "due"),
    [mistakeList, today]
  );
  const mistakeChunks = useMemo(() => chunkArray(dueMistakeList, STAGE_SIZE), [dueMistakeList]);
  const nextMistakeDueDate = useMemo(() => {
    if (mistakeList.length === 0) return null;
    const dates = mistakeList.map((m) => stageReviewStatus(m).dueDate).filter(Boolean).sort();
    return dates.length ? dates[0] : null;
  }, [mistakeList]);

  const switchMode = (m) => {
    setMode(m);
    setChapterIdx(0);
    setScreen("map");
  };
  // v4.19.0(改動F): levels themselves are never locked anymore — only
  // individual chapters within a level are (see selectChapter below), and
  // that applies uniformly to all four levels now, not just A1. So
  // switching levels is back to a plain tab switch, same as theme tabs.
  const changeLevel = (l) => {
    setLevel(l);
    setChapterIdx(0);
    setScreen("map");
  };
  const changeTheme = (t) => {
    setTheme(t);
    setChapterIdx(0);
    setScreen("map");
  };
  // v4.19.0(改動F): every level's chapters (2nd chapter onward) are
  // individually gated behind CHAPTER_UNLOCK_POINTS now, not just A1's.
  // Tapping a locked chapter opens the confirm popup (chapterUnlockPrompt)
  // instead of switching straight in — see confirmUnlockChapter below for
  // the actual spend. Themes/mistake-book chapters are never gated.
  const selectChapter = (idx) => {
    if (mode === "level" && !isChapterUnlocked(level, idx, unlockedChapters)) {
      setChapterUnlockPrompt({ levelKey: level, chapterIdx: idx });
      return;
    }
    setChapterIdx(idx);
  };

  // v4.19.0(改動F): actually spends the points and marks the chapter
  // unlocked. Guarded on affordability so it's a no-op if somehow called
  // without enough points (the confirm popup only shows a clickable "花點數
  // 解鎖" button when affordable in the first place, so this guard should
  // never actually trigger in normal use — it's a safety net, not the
  // primary gate).
  const confirmUnlockChapter = () => {
    if (!chapterUnlockPrompt) return;
    const { levelKey, chapterIdx } = chapterUnlockPrompt;
    if (points < CHAPTER_UNLOCK_POINTS) return;
    setPoints((p) => p - CHAPTER_UNLOCK_POINTS);
    setUnlockedChapters((prev) => ({ ...prev, [`${levelKey}:${chapterIdx}`]: true }));
    setChapterUnlockPrompt(null);
    setChapterIdx(chapterIdx);
  };

  // v4.9.0 item③④ / v4.18.0 item⑤: check-in logic, shared by two triggers —
  // the manual "打卡" tap on the check-in calendar screen, AND (new in
  // v4.18.0) automatically whenever a regular stage quiz is completed, so
  // the user no longer has to separately remember to tap 打卡 on a day they
  // already studied. A no-op if today is already checked in (guards against
  // double-counting, whichever trigger fires first on a given day). Also
  // checks whether today's check-in completes a full Mon–Sun week (item④'s
  // +50 全勤 bonus) — computed against the updated checkins map (including
  // today) so the bonus can fire on the same call that completes the week,
  // not one day late.
  const performCheckin = () => {
    const today = todayStr();
    if (checkins[today]) return;
    const updatedCheckins = { ...checkins, [today]: true };
    setCheckins(updatedCheckins);

    const wKey = weekKeyFor(today);
    const weekComplete = weekDates(today).every((d) => updatedCheckins[d]);
    const alreadyPaid = !!bonusWeeks[wKey];
    const earnedThisTap = POINTS_CHECKIN + (weekComplete && !alreadyPaid ? POINTS_FULL_WEEK_BONUS : 0);
    setPoints((p) => p + earnedThisTap);
    if (weekComplete && !alreadyPaid) {
      setBonusWeeks((prev) => ({ ...prev, [wKey]: true }));
    }
  };

  const stageProgKey = (stageWords) => progKeyFor(mode, activeKey, stageWords);

  const enterStage = (stageWords, stageLabel) => {
    const key = stageProgKey(stageWords);
    setActiveStage({ key, words: stageWords, stageLabel, kind: "stage" });
    setSkipListening(false);
    setScreen("lesson");
  };

  const enterMistakeReview = (chunk, idx) => {
    const words = chunk.map((m) => m.word);
    const key = `mistake-review:${todayStr()}:${idx}`;
    setActiveStage({ key, words, stageLabel: `錯題複習 ${idx + 1}`, kind: "mistake" });
    setSkipListening(false);
    setScreen("lesson");
  };

  // v4.8.0 item ⑧: enter the supplementary "複數形式" sub-stage — a teaching
  // page (reusing the "lesson" screen, kind: "plural") followed by its own
  // quiz. This is intentionally NOT part of the main SRS/mistake-book
  // bookkeeping — no progress/srs record is written for it (see the
  // kind === "plural" branch in nextQuestion() below), so it's never subject
  // to the same-day lock above either.
  const enterPluralStage = (stageWords, stageLabel) => {
    setActiveStage({
      key: `plural:${stageProgKey(stageWords)}`,
      words: pluralEligibleWords(stageWords),
      stageLabel,
      kind: "plural",
    });
    setSkipListening(false);
    setScreen("lesson");
  };

  // v4.44.0: 錯題本的字不夠湊 4 個選項時的補充來源：先用學過的字，還不夠(例如剛匯入進度)才用 A1。
  const mistakeBackupPool = () => {
    if (activeStage.kind !== "mistake") return [];
    return learnedWordPool.length >= STAGE_SIZE ? learnedWordPool : [...learnedWordPool, ...WORD_BANK.A1];
  };

  const startQuiz = () => {
    if (activeStage.kind === "plural") {
      setQuizState({
        questions: buildPluralQuestions(activeStage.words),
        qIndex: 0,
        correct: 0,
        selectedIndex: null,
        inputValue: "",
        showFeedback: false,
        attemptNumber: 1,
        wrongEs: [],
        repeatCounts: {},
      });
      setScreen("quiz");
      return;
    }
    const prog = progress[activeStage.key];
    const attemptNumber = (prog?.plays || 0) + 1;
    const distractorPool = activeStage.kind === "mistake" ? Object.values(mistakes).map((m) => m.word) : bank;
    const questions = buildQuestions(activeStage.words, attemptNumber, distractorPool, skipListening, mistakeBackupPool());
    setQuizState({
      questions,
      qIndex: 0,
      correct: 0,
      selectedIndex: null,
      inputValue: "",
      showFeedback: false,
      attemptNumber,
      wrongEs: [],
      repeatCounts: {},
    });
    setScreen("quiz");
  };

  // v4.20.0(改動H1): 「已學過的字」定義成「所在小關卡至少完成過一次測驗
  // (progress[key].plays > 0)」——橫跨所有分級 + 所有主題掃一次，用 Map
  // 依 es 去重(同一個字如果同時出現在分級跟主題兩邊，只算一份)。只依賴
  // progress 這個既有 state,不需要新的追蹤欄位。
  const learnedWordPool = useMemo(() => {
    const pool = new Map();
    LEVELS.forEach((l) => {
      chunkStages(WORD_BANK[l] || []).forEach((s) => {
        const key = progKeyFor("level", l, s.words);
        if (progress[key] && progress[key].plays > 0) {
          s.words.forEach((w) => pool.set(w.es, w));
        }
      });
    });
    THEMES.forEach((t) => {
      chunkStagesForTheme(t, THEME_BANK[t] || []).forEach((s) => {
        const key = progKeyFor("theme", t, s.words);
        if (progress[key] && progress[key].plays > 0) {
          s.words.forEach((w) => pool.set(w.es, w));
        }
      });
    });
    return Array.from(pool.values());
  }, [progress]);

  // v4.22.0(合併回配對遊戲): 「待複習到期的字」——掃過所有分級+主題的
  // 小關卡，只挑 stageReviewStatus 為 "due"(今天是排定複習日)的關卡，
  // 把裡面的字收集起來。
  const dueReviewWordPool = useMemo(() => {
    const pool = new Map();
    LEVELS.forEach((l) => {
      chunkStages(WORD_BANK[l] || []).forEach((s) => {
        const key = progKeyFor("level", l, s.words);
        if (stageReviewStatus(srs[key]).state === "due") {
          s.words.forEach((w) => pool.set(w.es, w));
        }
      });
    });
    THEMES.forEach((t) => {
      chunkStagesForTheme(t, THEME_BANK[t] || []).forEach((s) => {
        const key = progKeyFor("theme", t, s.words);
        if (stageReviewStatus(srs[key]).state === "due") {
          s.words.forEach((w) => pool.set(w.es, w));
        }
      });
    });
    return Array.from(pool.values());
  }, [srs, today]);

  // 配對遊戲優先字庫 = 錯題本裡的字(答錯過) ∪ 待複習到期的字。這兩批字
  // 都必然是「已經至少完成過一次測驗」的字(mistakes 只在第14天複習後
  // 寫入、due 狀態的 srs 紀錄只在第一次完成測驗後建立)，所以一定是
  // learnedWordPool 的子集，不用另外檢查。
  const matchWordPool = useMemo(() => {
    const pool = new Map();
    mistakeList.forEach((m) => pool.set(m.es, m.word));
    dueReviewWordPool.forEach((w) => pool.set(w.es, w));
    return pool;
  }, [mistakeList, dueReviewWordPool]);

  // 只要「已學過的字」滿 MATCH_PAIR_COUNT 個，遊戲就一定玩得起來——優先
  // 字庫不夠 8 個時，startMatchGame 會從 learnedWordPool 其餘的字隨機
  // 補滿(見下方)，所以開放條件看 learnedWordPool 而不是看 matchWordPool
  // 大小。
  const matchReady = learnedWordPool.length >= MATCH_PAIR_COUNT;
  const matchDoneToday = matchGameDate === todayStr();

  // v4.24.0: ser/estar 練習——從 SER_ESTAR_PRACTICE 隨機抽 SER_ESTAR_ROUND 題。
  const startSerEstar = () => {
    const picked = shuffle(SER_ESTAR_PRACTICE).slice(0, SER_ESTAR_ROUND).map((q) => ({ ...q, retry: false }));
    setSeState({ queue: picked, qIndex: 0, firstTry: 0, selected: null, showFeedback: false, earned: 0 });
    setScreen("serEstar");
  };

  // v4.26.0: 「規則練習」設定表——冠詞練習(v4.25.0)和一致性練習共用同一個畫面，
  // 差別只在題庫、分類名稱、點數和「今天拿過點數沒」的日期欄位。之後再加同類型
  // 的練習，只要在 grammar_bank.js 加題庫 + 這裡加一筆設定。
  const RULE_PRACTICES = {
    articles: { title: "冠詞練習", bank: ARTICLES_PRACTICE, cats: ARTICLE_CATS, round: ARTICLES_ROUND, points: POINTS_ARTICLES, doneDate: articlesDate, setDoneDate: setArticlesDate },
    agree: { title: "一致性練習", bank: AGREE_PRACTICE, cats: AGREE_CATS, round: AGREE_ROUND, points: POINTS_AGREE, doneDate: agreeDate, setDoneDate: setAgreeDate },
    exam: { title: "綜合小考", bank: null, cats: EXAM_CATS, round: EXAM_PER_GROUP * 4, points: POINTS_EXAM, doneDate: examDate, setDoneDate: setExamDate },
    reflex: { title: "反身動詞練習", bank: REFLEX_PRACTICE, cats: REFLEX_CATS, round: REFLEX_ROUND, points: POINTS_REFLEX, doneDate: reflexDate, setDoneDate: setReflexDate },
  };

  // 從題庫隨機抽 round 題；填空題和選意思題的選項順序也打亂。
  // v4.36.0 綜合小考：ser/estar、冠詞、一致性、反身動詞四個題庫各抽 EXAM_PER_GROUP 題，
  // 全部轉成同一種題目格式，cat 改成「題庫」(結果頁就能看到四類各自的答對率)。
  const buildExamPool = () => {
    const toSerEstar = (q) => {
      const isSer = SER_FORMS.includes(q.answer);
      const i = (isSer ? SER_FORMS : ESTAR_FORMS).indexOf(q.answer);
      const counterpart = (isSer ? ESTAR_FORMS : SER_FORMS)[i];
      const others = shuffle([...SER_FORMS, ...ESTAR_FORMS].filter((f) => f !== q.answer && f !== counterpart)).slice(0, 2);
      return { type: "fill", cat: "se", sentence: q.sentence, gloss: q.gloss, zh: q.zh, answer: q.answer, options: [q.answer, counterpart, ...others], reason: q.reason };
    };
    const pick = (arr, cat) => shuffle(arr).slice(0, EXAM_PER_GROUP).map((q) => ({ ...q, cat }));
    return shuffle([
      ...pick(SER_ESTAR_PRACTICE.map(toSerEstar), "se"),
      ...pick(ARTICLES_PRACTICE, "articles"),
      ...pick(AGREE_PRACTICE, "agree"),
      ...pick(REFLEX_PRACTICE, "reflex"),
    ]);
  };
  const startRulePractice = (kind) => {
    const cfg = RULE_PRACTICES[kind];
    const sourceBank = kind === "exam" ? buildExamPool() : shuffle(cfg.bank).slice(0, cfg.round);
    const picked = sourceBank
      .map((q) => ({ ...q, choices: q.type === "tf" ? ["正確", "有錯"] : shuffle(q.options), retry: false }));
    setArtState({ kind, queue: picked, qIndex: 0, firstTry: 0, selected: null, showFeedback: false, earned: 0, results: [] });
    setScreen("rulePractice");
  };
  const startArticles = () => startRulePractice("articles");
  const startAgree = () => startRulePractice("agree");
  const startReflex = () => startRulePractice("reflex");
  const startExam = () => startRulePractice("exam");

  const startMatchGame = () => {
    if (!matchReady || matchDoneToday) return;
    const priority = shuffle(Array.from(matchWordPool.values()));
    const filler = shuffle(learnedWordPool.filter((w) => !matchWordPool.has(w.es)));
    const sample = [...priority, ...filler].slice(0, MATCH_PAIR_COUNT);
    const pairs = sample.map((w, i) => ({ idx: i, es: w.es, zh: w.zh }));
    setActiveStage({ key: `match:${todayStr()}`, words: sample, stageLabel: "單字配對", kind: "match" });
    setMatchState({
      pairs,
      leftOrder: shuffle(pairs.map((p) => p.idx)),
      rightOrder: shuffle(pairs.map((p) => p.idx)),
      matched: [],
      selectedLeft: null,
      selectedRight: null,
      wrongPair: null,
      combo: 0,
      bestCombo: 0,
      wrongAttempts: 0,
    });
    setScreen("match");
  };

  // 點卡片的處理邏輯：左右各選一張，選滿一組就立刻判定。答對：兩張都鎖定
  // (matched)，連擊+1；答錯：短暫標紅(wrongPair)，連擊歸零，並記一次
  // wrongAttempts(用來算配對遊戲自己的「正確率」——見 finishMatchGame)。
  const handleMatchTap = (side, idx) => {
    setMatchState((prev) => {
      if (!prev || prev.wrongPair) return prev; // 紅色提示還沒消失前不接受新點擊
      if (prev.matched.includes(idx)) return prev; // 已鎖定的字不能再選

      const next = { ...prev };
      if (side === "left") {
        next.selectedLeft = prev.selectedLeft === idx ? null : idx;
      } else {
        next.selectedRight = prev.selectedRight === idx ? null : idx;
      }

      if (next.selectedLeft != null && next.selectedRight != null) {
        if (next.selectedLeft === next.selectedRight) {
          next.matched = [...prev.matched, next.selectedLeft];
          next.combo = prev.combo + 1;
          next.bestCombo = Math.max(prev.bestCombo, next.combo);
          next.selectedLeft = null;
          next.selectedRight = null;
        } else {
          next.wrongPair = { left: next.selectedLeft, right: next.selectedRight };
          next.combo = 0;
          next.wrongAttempts = prev.wrongAttempts + 1;
        }
      }
      return next;
    });
  };

  // 答錯配對短暫標紅後自動清除(650ms)，讓使用者看得到是哪兩張選錯了，
  // 之後才能繼續點下一組。
  useEffect(() => {
    if (!matchState || !matchState.wrongPair) return;
    const t = setTimeout(() => {
      setMatchState((prev) => (prev ? { ...prev, wrongPair: null, selectedLeft: null, selectedRight: null } : prev));
    }, 650);
    return () => clearTimeout(t);
  }, [matchState?.wrongPair]);

  // 8 組全部配對成功 → 結算。刻意不影響 SRS/progress/錯題本(跟原本每日
  // 隨堂測驗一樣，是純額外練習)，只發一次點數並記錄今天玩過。
  const finishMatchGame = () => {
    setMatchState((prev) => {
      if (!prev) return prev;
      const totalAttempts = prev.pairs.length + prev.wrongAttempts;
      const accuracy = Math.round((prev.pairs.length / totalAttempts) * 100);
      setPoints((p) => p + POINTS_MATCH_GAME);
      setMatchGameDate(todayStr());
      bumpPlay("match");
      setResultData({
        correct: prev.pairs.length,
        total: totalAttempts,
        accuracy,
        bestCombo: prev.bestCombo,
        pointsEarned: POINTS_MATCH_GAME,
      });
      setScreen("result");
      return null;
    });
  };

  useEffect(() => {
    if (!matchState) return;
    if (matchState.pairs.length > 0 && matchState.matched.length === matchState.pairs.length) {
      finishMatchGame();
    }
  }, [matchState?.matched?.length]);


  const ttsSpeak = (text) => {
    try {
      if (!spanishVoiceResolved) refreshSpanishVoice();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = cachedSpanishVoice ? cachedSpanishVoice.lang : "es-ES";
      if (cachedSpanishVoice) u.voice = cachedSpanishVoice;
      window.speechSynthesis.speak(u);
    } catch (e) {
      /* speech synthesis unavailable */
    }
  };

  // Prefer the pre-generated audio file for this word (guaranteed to
  // actually be Spanish). Only fall back to the browser's own TTS voice
  // guessing if there's no audio file yet (word not covered) or the file
  // fails to load/play for some reason.
  const speak = (text) => {
    const file = AUDIO_MAP[text];
    if (!file) {
      ttsSpeak(text);
      return;
    }
    try {
      const audio = new window.Audio(AUDIO_BASE + file);
      let fellBack = false;
      const fallback = () => {
        if (fellBack) return;
        fellBack = true;
        ttsSpeak(text);
      };
      audio.addEventListener("error", fallback);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(fallback);
      }
    } catch (e) {
      ttsSpeak(text);
    }
  };

  // v4.8.0 item ①: audio2zh ("聽音辨義") questions auto-play their audio the
  // moment they appear, instead of requiring a click first — the click-to-
  // replay button stays available too. Depends on qIndex (not showFeedback),
  // so it fires exactly once per question, not again when the answer is
  // revealed.
  useEffect(() => {
    if (screen !== "quiz" || !quizState) return;
    const q = quizState.questions[quizState.qIndex];
    if (q && q.type === "audio2zh") speak(q.word.es);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, quizState && quizState.qIndex, quizState && quizState.questions]);

  // v4.8.0 item ⑨: a word answered wrong reappears later in the SAME quiz
  // session, up to 2 extra times (so at most 3 total attempts on that word
  // this session — it stops resurfacing as soon as it's answered correctly).
  // These repeats are inserted on top of the original question list, never
  // replacing anything, which is also why the accuracy denominator
  // (quizState.questions.length, used in nextQuestion()) is correct without
  // any extra bookkeeping — it just naturally grows as repeats are added.
  // Not applied to the "plural" sub-stage quiz, which is intentionally a
  // simple one-pass drill.
  const MAX_EXTRA_REPEATS = 2;
  const submitAnswer = (isCorrect) => {
    setQuizState((prev) => {
      const q = prev.questions[prev.qIndex];
      let questions = prev.questions;
      let repeatCounts = prev.repeatCounts || {};
      if (!isCorrect && activeStage.kind !== "plural") {
        const es = q.word.es;
        const usedRepeats = repeatCounts[es] || 0;
        if (usedRepeats < MAX_EXTRA_REPEATS) {
          const distractorPool = activeStage.kind === "mistake" ? Object.values(mistakes).map((m) => m.word) : bank;
          const distractorSource = distractorPool && distractorPool.length > activeStage.words.length ? distractorPool : activeStage.words;
          const repeatType = q.type === "gender" ? "gender" : pickOneType(prev.attemptNumber, skipListening);
          const newQ = makeQuestionFor(q.word, repeatType, `${es}-repeat-${usedRepeats + 1}`, distractorSource, mistakeBackupPool());
          // Insert a few questions further along (not immediately next), so
          // the repeat isn't trivially answered right after seeing the
          // correct answer just now.
          const insertAt = Math.min(questions.length, prev.qIndex + 2 + Math.floor(Math.random() * 3));
          questions = [...questions.slice(0, insertAt), newQ, ...questions.slice(insertAt)];
          repeatCounts = { ...repeatCounts, [es]: usedRepeats + 1 };
        }
      }
      return {
        ...prev,
        questions,
        repeatCounts,
        showFeedback: true,
        correct: prev.correct + (isCorrect ? 1 : 0),
        _wasCorrect: isCorrect,
        wrongEs: isCorrect ? prev.wrongEs : [...(prev.wrongEs || []), q.word.es],
      };
    });
  };

  const chooseOption = (idx) => {
    if (quizState.showFeedback) return;
    const q = quizState.questions[quizState.qIndex];
    const chosen = q.options[idx];
    // v4.8.0 item ⑦: gender questions' options are plain "m"/"f" codes, not
    // word objects, so they need their own correctness check.
    const isCorrect = q.type === "gender" ? chosen === q.word.gender : chosen.es === q.word.es;
    setQuizState((prev) => ({ ...prev, selectedIndex: idx }));
    submitAnswer(isCorrect);
  };

  const submitSpelling = () => {
    if (quizState.showFeedback || isBlankAnswer(quizState.inputValue)) return;
    const q = quizState.questions[quizState.qIndex];
    // v4.17.0 item ②: pluralSpelling questions ask for the PLURAL form, so
    // check against q.word.plural instead of the singular q.word.es.
    const target = q.type === "pluralSpelling" ? q.word.plural : q.word.es;
    const isCorrect = checkSpellingAnswer(quizState.inputValue, target);
    submitAnswer(isCorrect);
  };

  const spellingInputRef = React.useRef(null);
  const SPECIAL_CHARS = ["ñ", "Ñ", "¿", "¡", "ü", "Ü", "á", "é", "í", "ó", "ú"];
  const insertSpecialChar = (char) => {
    const el = spellingInputRef.current;
    const current = quizState?.inputValue ?? "";
    const start = el && el.selectionStart != null ? el.selectionStart : current.length;
    const end = el && el.selectionEnd != null ? el.selectionEnd : current.length;
    const newValue = current.slice(0, start) + char + current.slice(end);
    setQuizState((prev) => ({ ...prev, inputValue: newValue }));
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      const pos = start + char.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const nextQuestion = () => {
    const isLast = quizState.qIndex + 1 >= quizState.questions.length;
    if (isLast) {
      const total = quizState.questions.length;
      const accuracy = Math.round((quizState.correct / total) * 100);
      const wrongEs = quizState.wrongEs || [];

      if (activeStage.kind === "plural") {
        // v4.8.0 item ⑧: the plural sub-stage is a standalone supplementary
        // drill — intentionally outside the SRS/progress/mistake-book
        // system entirely, so there's nothing to persist here.
      } else if (activeStage.kind === "mistake") {
        // This session is a scheduled review of words already in the mistake
        // book. Advance each reviewed word's own 2/3/7/14-day cycle. Only the
        // FINAL check-in of that cycle (equivalent to "Day 14") decides the
        // outcome: still wrong → stays in the mistake book and the cycle
        // restarts from today; correct → the word graduates and is removed.
        const updatedMistakes = { ...mistakes };
        activeStage.words.forEach((w) => {
          const rec = updatedMistakes[w.es];
          if (!rec) return;
          // v4.44.0: 還沒到期(例如剛複習完按「再玩一次」)只算練習，不推進排程，跟一般關卡一致。
          if (stageReviewStatus(rec).state !== "due") return;
          const wasWrong = wrongEs.includes(w.es);
          const newStepIndex = rec.stepIndex + 1;
          if (newStepIndex >= SRS_SCHEDULE.length) {
            if (wasWrong) {
              updatedMistakes[w.es] = { ...rec, day1Date: todayStr(), stepIndex: 0, cycles: (rec.cycles || 0) + 1 };
            } else {
              delete updatedMistakes[w.es];
            }
          } else {
            updatedMistakes[w.es] = { ...rec, stepIndex: newStepIndex, lastReviewDate: todayStr() };
          }
        });
        setMistakes(updatedMistakes);
      } else {
        setProgress((prev) => {
          const p = prev[activeStage.key] || { plays: 0, bestAccuracy: null };
          return {
            ...prev,
            [activeStage.key]: {
              plays: p.plays + 1,
              bestAccuracy: p.bestAccuracy == null ? accuracy : Math.max(p.bestAccuracy, accuracy),
              lastAccuracy: accuracy,
            },
          };
        });

        // v4.9.0 item④: completing a regular stage quiz earns points, every
        // time (no daily cap, no "first time only" restriction — matches the
        // confirmed design: "完成一個小關卡:+10點"). Mistake reviews and the
        // plural sub-stage deliberately do NOT earn points here, since only
        // this branch (kind === "stage") runs this code.
        setPoints((p) => p + POINTS_STAGE_COMPLETE);

        // v4.18.0 item⑤: completing a regular stage quiz also auto-counts
        // today as checked in — the user no longer needs to separately tap
        // 打卡 on a day they've already studied. performCheckin() is a no-op
        // if today's already checked in (e.g. they tapped 打卡 manually
        // earlier, or already completed another stage today), so this never
        // double-pays the +10 打卡 points or the weekly bonus.
        performCheckin();

        // Spaced-repetition bookkeeping for this stage.
        const rec = srs[activeStage.key];
        if (!rec) {
          // First-ever completion of this stage = "Day 1". Kick off the
          // 2/3/7/14-day review schedule from today.
          setSrs((prev) => ({ ...prev, [activeStage.key]: { day1Date: todayStr(), stepIndex: 0 } }));
        } else {
          const status = stageReviewStatus(rec);
          // Only a completion made ON/AFTER the scheduled due date consumes
          // the review slot — replaying early is just extra practice and
          // doesn't fast-forward the schedule.
          if (status.state === "due") {
            const newStepIndex = rec.stepIndex + 1;
            setSrs((prev) => ({ ...prev, [activeStage.key]: { ...rec, stepIndex: newStepIndex, lastReviewDate: todayStr() } }));
            // Day-14 review just happened — anything still wrong today goes
            // into the mistake book and starts its own 2/3/7/14 cycle.
            if (newStepIndex >= SRS_SCHEDULE.length && wrongEs.length > 0) {
              setMistakes((prev) => {
                const next = { ...prev };
                wrongEs.forEach((es) => {
                  const wordObj = activeStage.words.find((w) => w.es === es);
                  if (!wordObj) return;
                  if (!next[es]) {
                    next[es] = {
                      word: wordObj,
                      sourceLabel: `${info.label} · ${activeStage.stageLabel}`,
                      day1Date: todayStr(),
                      stepIndex: 0,
                      cycles: 0,
                    };
                  }
                });
                return next;
              });
            }
          }
        }
      }

      setResultData({
        correct: quizState.correct,
        total,
        accuracy,
        attemptNumber: quizState.attemptNumber,
        pointsEarned: activeStage.kind === "stage" ? POINTS_STAGE_COMPLETE : 0,
      });
      setScreen("result");
    } else {
      setQuizState((prev) => ({
        ...prev,
        qIndex: prev.qIndex + 1,
        selectedIndex: null,
        inputValue: "",
        showFeedback: false,
      }));
    }
  };

  const backToMap = () => {
    setScreen("map");
    setActiveStage(null);
    setQuizState(null);
    setResultData(null);
    setLibraryTopic(null);
    setMatchState(null);
  };

  // ---------------------------------------------------------------------
  // v4.44.0: 防連點。換題或顯示對錯後，按鈕會換成別的內容，連點的第二下
  // 會落在新按鈕上(直接答到下一題，或跳過解析)。所以畫面一換就先擋住點擊，
  // 停手 TAP_GUARD_MS 後才接受；擋下的每一下會重新計時，連點再多下也不會漏。
  // ---------------------------------------------------------------------
  const TAP_GUARD_MS = 350;
  const guardedStep =
    screen === "quiz" ? quizState : screen === "serEstar" ? seState : screen === "rulePractice" ? artState : screen === "pronounLab" && labStep === "tier1" ? labT1 : null;
  const tapStepKey = guardedStep
    ? `${screen}:${guardedStep.qIndex}:${guardedStep.showFeedback}`
    : screen === "result" || (screen === "pronounLab" && labStep === "tier1result") ? "result" : null;
  const tapGuardUntil = React.useRef(0);
  React.useLayoutEffect(() => {
    tapGuardUntil.current = tapStepKey ? performance.now() + TAP_GUARD_MS : 0;
  }, [tapStepKey]);
  useEffect(() => {
    const onClick = (e) => {
      if (performance.now() >= tapGuardUntil.current) return;
      tapGuardUntil.current = performance.now() + TAP_GUARD_MS;
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener("click", onClick, true); // capture: 要比 React 的 onClick 先執行
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  const replayStage = () => {
    setScreen("lesson");
    setQuizState(null);
    setResultData(null);
  };

  // ---------------------------------------------------------------------
  // v4.43.0: 手機返回鍵。畫面切換只靠 React state,瀏覽器沒有「上一頁」可退，
  // 所以以前按返回就直接離開 App。現在每往內一層就在瀏覽器紀錄加一筆
  // (history.state.appDepth = 第幾層),按返回時退一層，結果跟畫面左上角的箭頭一樣；
  // 在首頁(第 0 層)按返回才離開 App。
  //
  // 紀錄只在使用者點進下一層時新增，不可以在返回當下「補一筆」擋住離開：
  // Chrome 會跳過沒有使用者操作就新增的紀錄，那種寫法在 Android 上不可靠。
  // ---------------------------------------------------------------------
  const inPractice = (screen === "serEstar" && seState) || (screen === "rulePractice" && artState);
  const inSubView = inPractice || (screen === "library" && libraryTopic) || screen === "pronounLab" || (screen === "lesson" && pluralPopup);
  const navDepth =
    screen === "map" ? (chapterUnlockPrompt ? 1 : 0) : (inSubView ? 2 : 1) + (screen === "pronounLab" && labStep !== "pick" ? 1 : 0);

  const goBackOneLevel = () => {
    if (chapterUnlockPrompt) setChapterUnlockPrompt(null);
    else if (screen === "lesson" && pluralPopup) setPluralPopup(null);
    else if (screen === "library" && libraryTopic) setLibraryTopic(null);
    else if (screen === "pronounLab" && labStep !== "pick") {
      setLabStep("pick");
      setLabVerb(null);
      setLabT1(null);
    } else if (inPractice || screen === "pronounLab") {
      setSeState(null);
      setArtState(null);
      setScreen("games");
    } else backToMap();
  };

  const navRef = React.useRef({ settling: false });
  navRef.current.depth = navDepth;
  navRef.current.goBack = goBackOneLevel;

  // 讓瀏覽器紀錄的層數跟畫面一致：畫面比較深就補紀錄，比較淺(按了畫面上的返回)就退回去。
  const syncHistory = () => {
    const nav = navRef.current;
    if (nav.settling) return; // 正在等瀏覽器退完，popstate 會再同步一次
    let at = historyDepth();
    while (at < nav.depth) window.history.pushState({ appDepth: ++at }, "");
    if (at > nav.depth) {
      nav.settling = true;
      window.history.go(nav.depth - at);
    }
  };

  useEffect(syncHistory, [navDepth]);

  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    const onPopState = () => {
      const nav = navRef.current;
      if (nav.settling) {
        nav.settling = false;
        syncHistory();
      } else if (historyDepth() < nav.depth) {
        nav.goBack();
      } else {
        syncHistory(); // 電腦版按「下一頁」:畫面內容已經清掉，退回原本那層
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // ---------------------------------------------------------------------
  // Shared style helpers
  // ---------------------------------------------------------------------
  const TopBar = ({ title, onBack }) => (
    <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", padding: "1.5rem 1.25rem 1rem" }}>
      <button
        onClick={onBack}
        aria-label="返回"
        style={{
          background: "var(--c-primary)",
          border: "none",
          borderRadius: "9999px",
          width: "2.75rem",
          height: "2.75rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--c-onFill)",
          cursor: "pointer",
          flexShrink: 0,
        }}
      >
        <ArrowLeft size={17} />
      </button>
      <h2
        style={{
          fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
          fontWeight: 600,
          fontSize: "1.15rem",
          color: "var(--c-ink)",
          margin: 0,
        }}
      >
        {title}
      </h2>
    </div>
  );

  const GenderBadge = ({ word }) => {
    if (!word.gender || word.pos !== "n.") return null;
    const both = takesBothArticles(word);
    const isM = word.gender === "m";
    return (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace",
          fontSize: "0.72rem",
          fontWeight: 600,
          padding: "0.1rem 0.4rem",
          borderRadius: "0.3rem",
          background: both ? "#ECE4F1" : isM ? "#DCE8EF" : "#F2DCE4",
          color: both ? "#6A4A82" : isM ? "#36617D" : "#A13A5A",
          marginLeft: "0.4rem",
        }}
      >
        {both ? "陽陰皆可 el / la" : isM ? "陽性 el" : takesElFeminine(word) ? "陰性 el" : "陰性 la"}
      </span>
    );
  };

  // Small hint shown only when the Spanish word has a genuinely
  // close-looking English cognate (word.en) — a quick memory hook for
  // learners who already know English, e.g. "hospital" → "≈ hospital".
  // Not shown for every word on purpose: most words don't have a
  // recognizable English lookalike, and showing an unrelated translation
  // wouldn't help memorization the way a spelling match does.
  const CognateHint = ({ word }) => {
    if (!word.en) return null;
    return (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          fontSize: "0.68rem",
          color: "var(--c-muted)",
          fontStyle: "italic",
          marginLeft: "0.4rem",
        }}
      >
        ≈ {word.en}
      </span>
    );
  };

  // ---------------------------------------------------------------------
  // Screen: MAP
  // ---------------------------------------------------------------------
  if (screen === "map") {
    return (
      <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "3rem" }}>
        <div style={{ padding: "2.25rem 1.5rem 1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <BookOpenCheck size={22} color="var(--c-primary)" strokeWidth={2} />
            <h1
              style={{
                fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
                fontWeight: 600,
                fontSize: "1.2rem",
                lineHeight: 1.3,
                color: "var(--c-ink)",
                letterSpacing: "-0.01em",
                margin: 0,
                whiteSpace: "nowrap",
              }}
            >
              西班牙文：單字與文法小遊戲
            </h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "0.8rem", gap: "0.5rem" }}>
            <p style={{ color: "var(--c-muted2)", fontSize: "0.85rem", margin: 0, textWrap: "balance" }}>選分級或主題，開始今天的練習</p>
            <div style={{ display: "flex", gap: "0.15rem", flexShrink: 0 }}>
              {/* v4.20.0(改動G): 圖書館入口——刻意放在跟「關於本App」同一
                  排的獨立圖示按鈕，不是塞進分級/主題/錯題本那排 mode 分頁，
                  因為圖書館內容(字母/發音規則/代名詞參考)不是單字關卡，不
                  需要走 mode/bank/stages 那套邏輯，單純是另一個獨立畫面。 */}
              <button
                onClick={() => setScreen("library")}
                aria-label="圖書館"
                style={{
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  minWidth: "2.75rem",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.2rem",
                  color: "var(--c-muted)",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <span style={{ width: "2.25rem", height: "2.25rem", borderRadius: "9999px", background: "var(--c-surface)", border: "1px solid var(--c-line)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <BookOpen size={16} /></span>
                <span style={{ fontSize: "0.7rem", fontWeight: 600 }}>圖書館</span>
              </button>
              <button
                onClick={() => setScreen("games")}
                aria-label="遊戲區"
                style={{
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  minWidth: "2.75rem",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.2rem",
                  color: "var(--c-muted)",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <span style={{ width: "2.25rem", height: "2.25rem", borderRadius: "9999px", background: "var(--c-surface)", border: "1px solid var(--c-line)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IconGamepad size={16} /></span>
                <span style={{ fontSize: "0.7rem", fontWeight: 600 }}>遊戲</span>
              </button>
              <button
                onClick={() => setScreen("info")}
                aria-label="配色與設定"
                style={{
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  minWidth: "2.75rem",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.2rem",
                  color: "var(--c-muted)",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <span style={{ width: "2.25rem", height: "2.25rem", borderRadius: "9999px", background: "var(--c-surface)", border: "1px solid var(--c-line)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Palette size={16} /></span>
                <span style={{ fontSize: "0.7rem", fontWeight: 600 }}>配色</span>
              </button>
            </div>
          </div>
        </div>

        {/* v4.9.0 item③④: always-visible streak/points summary, tap to open
            the check-in calendar. Placed here (top of map, above the mode
            tabs) per the user's preference so progress is visible without an
            extra tap to find it. */}
        <div style={{ padding: "0 1.5rem 1.1rem" }}>
          <button
            onClick={() => setScreen("checkin")}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1.1rem",
              background: "var(--c-surface)",
              border: "1px solid var(--c-line)",
              borderRadius: "0.8rem",
              padding: "0.6rem",
              cursor: "pointer",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "var(--c-primaryDeep)" }}>
              <Flame size={15} />
              <span style={{ fontWeight: 700, fontSize: "0.85rem", fontVariantNumeric: "tabular-nums" }}>
                連續 {computeStreak(checkins, todayStr())} 天
              </span>
            </span>
            <span style={{ width: "1px", height: "1rem", background: "var(--c-line)" }} />
            <span style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: GOLD_TEXT }}>
              <Sparkles size={15} />
              <span style={{ fontWeight: 700, fontSize: "0.85rem", fontVariantNumeric: "tabular-nums" }}>
                {points} 點
              </span>
            </span>
            <span style={{ width: "1px", height: "1rem", background: "var(--c-line)" }} />
            <span style={{ display: "flex", alignItems: "center", color: "var(--c-muted2)" }}>
              <CalendarIcon size={15} />
            </span>
          </button>
        </div>

        {/* v4.22.0(合併回配對遊戲): 單字配對遊戲入口卡片，取代原本的每日
            隨堂測驗(同一個位置、同一套「每天限一次」機制)。三種狀態：
            字數不足(灰色不可點)、今天已完成(灰色不可點，顯示已完成)、
            可以挑戰(橘色可點)。 */}
        <div style={{ padding: "0 1.5rem 1.1rem" }}>
          <button
            onClick={startMatchGame}
            disabled={!matchReady || matchDoneToday}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              background: matchReady && !matchDoneToday ? "var(--c-primaryTint)" : "var(--c-surface)",
              border: `1px solid ${matchReady && !matchDoneToday ? "var(--c-primaryLine)" : "var(--c-line)"}`,
              borderRadius: "0.8rem",
              padding: "0.6rem",
              cursor: matchReady && !matchDoneToday ? "pointer" : "default",
              color: matchReady && !matchDoneToday ? "var(--c-primaryDeep)" : "var(--c-muted2)",
            }}
          >
            <Shuffle size={15} />
            <span style={{ fontWeight: 600, fontSize: "0.82rem" }}>
              {matchDoneToday
                ? "✅ 今日配對遊戲已完成"
                : matchReady
                ? `單字配對遊戲(${MATCH_PAIR_COUNT} 組 · 完成 +${POINTS_MATCH_GAME} 點)`
                : `再學過 ${Math.max(0, MATCH_PAIR_COUNT - learnedWordPool.length)} 個字才能挑戰配對遊戲`}
            </span>
          </button>
        </div>

        {unlockMessage && (
          <div
            style={{
              position: "fixed",
              left: "50%",
              bottom: "1.4rem",
              transform: "translateX(-50%)",
              background: "var(--c-ink)",
              color: "var(--c-onInk)",
              padding: "0.65rem 1.1rem",
              borderRadius: "0.7rem",
              fontSize: "0.8rem",
              fontWeight: 600,
              boxShadow: "0 4px 14px rgba(0,0,0,0.18)",
              zIndex: 50,
              whiteSpace: "nowrap",
            }}
          >
            {unlockMessage}
          </div>
        )}

        <div style={{ display: "flex", gap: "0.5rem", padding: "0 1.5rem 1rem" }}>
          {[
            { key: "level", label: "分級" },
            { key: "theme", label: "主題" },
            { key: "mistake", label: "錯題本" },
          ].map((m) => {
            const active = mode === m.key;
            const showDueDot = m.key === "mistake" && dueMistakeList.length > 0;
            return (
              <button
                key={m.key}
                onClick={() => switchMode(m.key)}
                style={{
                  position: "relative",
                  flex: 1,
                  padding: "0.6rem",
                  borderRadius: "0.7rem",
                  border: active ? "none" : "1px solid var(--c-line)",
                  background: active ? "var(--c-primary)" : "transparent",
                  color: active ? "var(--c-onFill)" : "var(--c-muted2)",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  cursor: "pointer",
                }}
              >
                {m.label}
                {showDueDot && (
                  <span
                    style={{
                      position: "absolute",
                      top: "0.3rem",
                      right: "0.5rem",
                      width: "0.4rem",
                      height: "0.4rem",
                      borderRadius: "9999px",
                      background: active ? "var(--c-bg)" : "#C0392B",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {mode === "level" && (
          // v4.19.0(改動F): levels are never locked anymore — the old
          // whole-level point threshold (A2/B1/B2) is gone, replaced by
          // per-chapter unlocking uniformly across all levels (see the
          // chapter tabs below). Back to a plain always-active tab row.
          <div style={{ display: "flex", gap: "0.6rem", padding: "0 1.5rem 1.5rem", overflowX: "auto" }}>
            {LEVELS.map((l) => {
              const active = l === level;
              const li = tintCat(LEVEL_INFO[l]);
              return (
                <button
                  key={l}
                  onClick={() => changeLevel(l)}
                  style={{
                    flexShrink: 0,
                    width: "3.6rem",
                    height: "3.6rem",
                    borderRadius: "9999px",
                    border: `2px dashed ${levelDueMap[l] ? "#C0392B" : active ? li.color : "var(--c-line3)"}`,
                    background: active ? li.light : "transparent",
                    color: active ? li.color : "var(--c-ink3)",
                    fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.05rem",
                    transform: active ? "rotate(-6deg)" : "rotate(0deg)",
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}
                >
                  {l}
                </button>
              );
            })}
          </div>
        )}

        {mode === "theme" && (
          // v4.18.0 item⑥ (revised after user testing): a single long
          // horizontal row of all 25 themes turned out to be too long to
          // swipe through comfortably. Split into rows of 10 themes each
          // (row 1 = themes 1-10, row 2 = 11-20, row 3 = 21-25...), stacked
          // vertically, each row independently horizontally-scrollable —
          // same building block as before (chunkArray, already used
          // elsewhere for stage/chapter splitting), just grouped smaller.
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", padding: "0 1.5rem 1.5rem" }}>
            {chunkArray(THEMES, 10).map((row, rowIdx) => (
              <div key={rowIdx} style={{ display: "flex", gap: "0.55rem", overflowX: "auto" }}>
                {row.map((t) => {
                  const active = t === theme;
                  const ti = tintCat(THEME_INFO[t]);
                  return (
                    <button
                      key={t}
                      onClick={() => changeTheme(t)}
                      style={{
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        padding: "0.5rem 0.8rem",
                        borderRadius: "9999px",
                        border: `1.5px solid ${themeDueMap[t] ? "#C0392B" : active ? ti.color : "var(--c-line3)"}`,
                        background: active ? ti.light : "transparent",
                        color: active ? ti.color : "var(--c-muted2)",
                        fontWeight: 600,
                        fontSize: "0.78rem",
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <span style={{ fontSize: "0.95rem" }}>{ti.icon}</span>
                      {ti.label}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* Chapter tabs (only shown if more than 1 chapter exists) */}
        {mode !== "mistake" && chapters.length > 1 && (
          <div style={{ display: "flex", gap: "0.5rem", padding: "0 1.5rem 1rem", overflowX: "auto" }}>
            {chapters.map((c) => {
              const active = c.index === chapterIdx;
              // v4.19.0(改動F): every level's chapters (not just A1's) are
              // now gated behind the same flat CHAPTER_UNLOCK_POINTS price.
              const locked = mode === "level" && !isChapterUnlocked(level, c.index, unlockedChapters);
              return (
                <button
                  key={c.index}
                  onClick={() => selectChapter(c.index)}
                  title={locked ? `花 ${CHAPTER_UNLOCK_POINTS} 點解鎖(目前 ${points} 點)` : undefined}
                  style={{
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                    padding: "0.45rem 0.8rem",
                    borderRadius: "0.6rem",
                    border: `1px solid ${locked ? "var(--c-line)" : chapterDueMap[c.index] ? "#C0392B" : active ? info.color : "var(--c-line3)"}`,
                    background: active && !locked ? info.light : "transparent",
                    color: locked ? "var(--c-faint)" : active ? info.color : "var(--c-muted2)",
                    fontVariantNumeric: "tabular-nums",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  {locked ? (
                    <React.Fragment>
                      <Lock size={11} />
                      {CHAPTER_UNLOCK_POINTS} 點解鎖
                    </React.Fragment>
                  ) : (
                    `單字 ${c.range}`
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Stage grid ("田" concept: each tile = a stage) */}
        {mode !== "mistake" && (
          <div style={{ padding: "0.5rem 1.5rem 0" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "0.7rem",
              }}
            >
              {(currentChapter?.stages || []).flatMap((stage, localIdx) => {
                const key = stageProgKey(stage.words);
                const prog = progress[key];
                const rec = srs[key];
                const reviewStatus = stageReviewStatus(rec);
                const isDue = reviewStatus.state === "due";
                // Use localIdx (position within THIS chapter) rather than
                // stage.index (position across the whole word bank) — using
                // the global index here double-counted the chapter offset
                // once chapters beyond the first one exist (100+ words).
                // Stage number is continuous across the whole level/theme
                // (chapter 2's first stage is 11, not 1 again), since chapters
                // are just a pagination grouping, not a separate counting unit.
                const stageNumber = currentChapter.index * CHAPTERS_STAGE_COUNT + localIdx + 1;
                // v4.8.0 item ⑧ / v4.8.3 redesign: the "複數形式" sub-stage
                // unlocks once the Day-3 review (SRS_SCHEDULE index 1) has
                // been consumed — i.e. rec.stepIndex has moved past it — and
                // only if this stage actually has enough plural-eligible
                // nouns to be worth a sub-stage at all. It now renders as its
                // own grid tile immediately after the parent stage's tile
                // (instead of a small overlay icon), so it's a first-class,
                // independently clickable item in the grid.
                const isNext = mode !== "mistake" && localIdx === nextLocalIdx && !isDue;
                const pluralWords = pluralEligibleWords(stage.words);
                const pluralReady = !!rec && rec.stepIndex >= 2 && pluralWords.length >= PLURAL_SUBSTAGE_MIN_WORDS;

                const tiles = [
                  <button
                    key={stage.index}
                    onClick={() => enterStage(stage.words, `第 ${stageNumber} 關`)}
                    style={{
                      width: "100%",
                      position: "relative",
                      background: isNext ? "var(--c-primary)" : prog ? info.light : "var(--c-surface)",
                      border: `1.5px solid ${isDue ? "#C0392B" : isNext ? "var(--c-primary)" : prog ? info.color : "var(--c-line3)"}`,
                      boxShadow: isNext ? "0 4px 12px rgba(0,0,0,0.12)" : "none",
                      borderRadius: "0.85rem",
                      padding: "0.75rem 0.5rem",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "0.3rem",
                      cursor: "pointer",
                      boxSizing: "border-box",
                    }}
                  >
                    {isDue && (
                      <span
                        title="該複習了"
                        style={{
                          position: "absolute",
                          top: "0.4rem",
                          right: "0.4rem",
                          width: "0.5rem",
                          height: "0.5rem",
                          borderRadius: "9999px",
                          background: "#C0392B",
                        }}
                      />
                    )}
                    <span
                      style={{
                        fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        color: isNext ? "var(--c-onFill)" : prog ? info.color : "var(--c-muted2)",
                      }}
                    >
                      {stageNumber}
                    </span>
                    <span style={{ fontSize: "0.72rem", color: isDue ? (isNext ? "var(--c-onFill)" : dueText) : isNext ? "var(--c-onFill)" : "var(--c-muted2)", fontWeight: isDue || isNext ? 700 : 400 }}>
                      {isDue ? "🔔 該複習了" : isNext ? (nothingPlayedYet ? "從這裡開始" : "下一關") : prog ? `玩過 ${prog.plays} 次` : "未挑戰"}
                    </span>
                  </button>,
                ];

                if (pluralReady) {
                  tiles.push(
                    <button
                      key={`${stage.index}-plural`}
                      title="複數形式練習"
                      onClick={() => enterPluralStage(stage.words, `第 ${stageNumber} 關 · 複數形式`)}
                      style={{
                        width: "100%",
                        background: "var(--c-surface2)",
                        border: "1.5px dashed var(--c-dashed)",
                        borderRadius: "0.85rem",
                        padding: "0.75rem 0.5rem",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "0.3rem",
                        cursor: "pointer",
                        boxSizing: "border-box",
                      }}
                    >
                      <Sparkles size={17} color={GOLD_TEXT} />
                      <span
                        style={{
                          fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace",
                          fontWeight: 700,
                          fontSize: "0.78rem",
                          color: "var(--c-muted)",
                        }}
                      >
                        {stageNumber}-los/las
                      </span>
                    </button>
                  );
                }

                return tiles;
              })}
            </div>
          </div>
        )}

        {/* Mistake book ("錯題本") */}
        {mode === "mistake" && (
          <div style={{ padding: "0.5rem 1.5rem 0" }}>
            <div style={{ display: "flex", gap: "0.6rem", marginBottom: "1.1rem" }}>
              <div style={{ flex: 1, background: "var(--c-surface)", borderRadius: "0.8rem", padding: "0.7rem 0.6rem", textAlign: "center" }}>
                <div style={{ fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", fontWeight: 700, fontSize: "1.1rem", color: "var(--c-ink)" }}>
                  {mistakeList.length}
                </div>
                <div style={{ fontSize: "0.65rem", color: "var(--c-muted)", marginTop: "0.1rem" }}>錯題本總數</div>
              </div>
              <div style={{ flex: 1, background: dueMistakeList.length > 0 ? mistakeInfo.light : "var(--c-surface)", borderRadius: "0.8rem", padding: "0.7rem 0.6rem", textAlign: "center" }}>
                <div style={{ fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", fontWeight: 700, fontSize: "1.1rem", color: dueMistakeList.length > 0 ? mistakeInfo.color : "var(--c-ink)" }}>
                  {dueMistakeList.length}
                </div>
                <div style={{ fontSize: "0.65rem", color: "var(--c-muted)", marginTop: "0.1rem" }}>今日待複習</div>
              </div>
            </div>

            {dueMistakeList.length === 0 ? (
              <div style={{ background: "var(--c-surface)", borderRadius: "0.9rem", padding: "1.3rem 1.1rem", fontSize: "0.82rem", color: "var(--c-muted)", lineHeight: 1.6 }}>
                {mistakeList.length === 0
                  ? "太棒了，目前沒有任何錯題!當你在「分級」或「主題」關卡完成第 14 天複習時，答錯的單字才會自動收錄進這裡。"
                  : `目前沒有錯題需要複習。錯題本裡共有 ${mistakeList.length} 個字在排程中，下一次複習日期是 ${nextMistakeDueDate}。`}
              </div>
            ) : (
              <React.Fragment>
                <p style={{ fontSize: "0.78rem", color: "var(--c-muted)", marginTop: 0, marginBottom: "0.7rem" }}>
                  以下是今天到期的錯題複習關卡，每關最多 10 個字：
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.7rem" }}>
                  {mistakeChunks.map((chunk, idx) => (
                    <button
                      key={idx}
                      onClick={() => enterMistakeReview(chunk, idx)}
                      style={{
                        background: mistakeInfo.light,
                        border: `1.5px solid ${mistakeInfo.color}`,
                        borderRadius: "0.85rem",
                        padding: "0.75rem 0.5rem",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "0.3rem",
                        cursor: "pointer",
                      }}
                    >
                      <span style={{ fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", fontWeight: 700, fontSize: "0.85rem", color: mistakeInfo.color }}>
                        錯題 {idx + 1}
                      </span>
                      <span style={{ fontSize: "0.62rem", color: "var(--c-muted)" }}>{chunk.length} 個字</span>
                    </button>
                  ))}
                </div>
              </React.Fragment>
            )}

            {mistakeList.length > 0 && (
              <div style={{ marginTop: "1.4rem" }}>
                <div style={{ fontSize: "0.78rem", color: "var(--c-muted)", fontWeight: 600, marginBottom: "0.5rem" }}>
                  錯題清單({mistakeList.length})
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  {mistakeList
                    .slice()
                    .sort((a, b) => (stageReviewStatus(a).dueDate || "").localeCompare(stageReviewStatus(b).dueDate || ""))
                    .map((m) => {
                      const status = stageReviewStatus(m);
                      const due = status.state === "due";
                      return (
                        <div
                          key={m.es}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            background: "var(--c-surface)",
                            borderRadius: "0.6rem",
                            padding: "0.5rem 0.75rem",
                            fontSize: "0.78rem",
                          }}
                        >
                          <div>
                            <span style={{ fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontStyle: "italic", fontWeight: 600, color: "var(--c-ink)" }}>
                              {m.word.es}
                            </span>
                            <span style={{ color: "var(--c-muted)", marginLeft: "0.4rem" }}>{m.word.zh}</span>
                          </div>
                          <span style={{ color: due ? "var(--c-errText)" : "var(--c-muted2)", fontWeight: due ? 700 : 400 }}>
                            {due ? "🔔 待複習" : `下次 ${status.dueDate}`}
                          </span>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* v4.19.0(改動F): chapter-unlock confirm popup, same modal pattern
            as pluralPopup on the lesson screen (dark overlay + centered
            card). Shows a clickable "花點數解鎖" button when affordable,
            otherwise just the "還差 X 點" message with no purchase button. */}
        {chapterUnlockPrompt && (
          <div
            onClick={() => setChapterUnlockPrompt(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.55)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "2rem",
              zIndex: 50,
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                background: "var(--c-surface)",
                borderRadius: "1rem",
                padding: "1.5rem",
                width: "100%",
                maxWidth: "20rem",
                textAlign: "center",
              }}
            >
              <Lock size={22} color={GOLD_TEXT} />
              <div style={{ fontSize: "1rem", fontWeight: 700, color: "var(--c-ink)", marginTop: "0.6rem" }}>
                單字 {chapters.find((c) => c.index === chapterUnlockPrompt.chapterIdx)?.range} 尚未解鎖
              </div>
              <div style={{ fontSize: "0.82rem", color: "var(--c-muted)", marginTop: "0.5rem", lineHeight: 1.6 }}>
                花 <strong style={{ color: GOLD_TEXT }}>{CHAPTER_UNLOCK_POINTS} 點</strong> 就能解鎖這個大關(目前 {points} 點)。
              </div>
              {points >= CHAPTER_UNLOCK_POINTS ? (
                <button
                  onClick={confirmUnlockChapter}
                  style={{
                    marginTop: "1.1rem",
                    width: "100%",
                    padding: "0.65rem",
                    borderRadius: "0.6rem",
                    border: "none",
                    background: "#B98A2E",
                    color: "#2B2116",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  花 {CHAPTER_UNLOCK_POINTS} 點解鎖
                </button>
              ) : (
                <div style={{ fontSize: "0.78rem", color: "var(--c-errText)", marginTop: "1rem" }}>
                  還差 {CHAPTER_UNLOCK_POINTS - points} 點，再多完成幾個小關卡就有了。
                </div>
              )}
              <button
                onClick={() => setChapterUnlockPrompt(null)}
                style={{
                  marginTop: "0.6rem",
                  width: "100%",
                  padding: "0.55rem",
                  borderRadius: "0.6rem",
                  border: "1px solid var(--c-border)",
                  background: "transparent",
                  color: "var(--c-muted)",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                關閉
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---------------------------------------------------------------------
  // Screen: CHECKIN (v4.9.0 item③④: daily check-in calendar + streak + points)
  // ---------------------------------------------------------------------
  if (screen === "checkin") {
    const checkedInToday = !!checkins[today];
    const streak = computeStreak(checkins, today);
    const now = new Date();
    const year = now.getFullYear();
    const monthIdx0 = now.getMonth(); // 0-based
    const monthLabel = `${year}年${monthIdx0 + 1}月`;
    const daysInMonth = new Date(year, monthIdx0 + 1, 0).getDate();
    const firstWeekdayMon = (new Date(year, monthIdx0, 1).getDay() + 6) % 7; // 0=Mon..6=Sun
    const pad2 = (n) => String(n).padStart(2, "0");
    const cells = [];
    for (let i = 0; i < firstWeekdayMon; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);

    // v4.19.0(改動F): flat price now (CHAPTER_UNLOCK_POINTS for every
    // chapter, every level), so there's no more "which threshold is
    // closest" question — just how many chapters are still locked overall,
    // and whether the current balance already covers one.
    const totalLockedChapters = LEVELS.reduce((sum, lvl) => {
      const chapterCount = Math.ceil(Math.ceil((WORD_BANK[lvl] || []).length / STAGE_SIZE) / CHAPTERS_STAGE_COUNT);
      let locked = 0;
      for (let i = 1; i < chapterCount; i++) {
        if (!isChapterUnlocked(lvl, i, unlockedChapters)) locked++;
      }
      return sum + locked;
    }, 0);

    return (
      <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "3rem" }}>
        <TopBar title="打卡日曆" onBack={() => setScreen("map")} />

        <div style={{ padding: "0 1.25rem" }}>
          {/* v4.33.0: 學習歷程——把連續天數、最高連續、關卡與遊戲次數集中成一張卡，增加成就感 */}
          {(() => {
            const bestStreak = Math.max(computeBestStreak(checkins), streak);
            const stageList = Object.values(progress);
            const stagePlays = stageList.reduce((n, p) => n + (p.plays || 0), 0);
            const masteredStages = stageList.filter((p) => (p.bestAccuracy || 0) >= 80).length;
            const gameTotal = Object.values(gamePlays).reduce((n, v) => n + (v || 0), 0);
            const totalDays = Object.keys(checkins).filter((d) => checkins[d]).length;
            const tiles = [
              { v: streak, u: "天", l: "目前連續打卡" },
              { v: bestStreak, u: "天", l: "最高連續打卡" },
              { v: totalDays, u: "天", l: "累計打卡" },
              { v: masteredStages, u: "關", l: "熟練關卡(80%+)" },
              { v: stagePlays, u: "次", l: "關卡練習次數" },
              { v: gameTotal, u: "次", l: "遊戲玩過" },
            ];
            const names = { match: "配對", exam: "小考", serEstar: "ser/estar", articles: "冠詞", agree: "一致性", reflex: "反身動詞" };
            const detail = Object.keys(names).filter((k) => gamePlays[k]).map((k) => `${names[k]} ${gamePlays[k]}`).join(" · ");
            return (
              <div style={{ background: "var(--c-surface)", borderRadius: "0.9rem", padding: "1rem 1rem 0.9rem", marginBottom: "1.1rem" }}>
                <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--c-ink)", marginBottom: "0.7rem" }}>學習歷程</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.5rem" }}>
                  {tiles.map((t, i) => (
                    <div key={t.l} style={{ background: `var(--c-blk${(i % 4) + 1}Bg)`, boxShadow: `inset 0 4px 0 var(--c-blk${(i % 4) + 1})`, border: "1px solid var(--c-blkLine)", borderRadius: "0.7rem", padding: "0.85rem 0.4rem 0.6rem", textAlign: "center" }}>
                      <div style={{ color: `var(--c-blk${(i % 4) + 1}Text)`, fontWeight: 700 }}>
                        <span style={{ fontSize: "1.25rem" }}>{t.v}</span>
                        <span style={{ fontSize: "0.7rem", marginLeft: "0.15rem", fontWeight: 500 }}>{t.u}</span>
                      </div>
                      <div style={{ fontSize: "0.64rem", color: "var(--c-ink2)", marginTop: "0.2rem", lineHeight: 1.3 }}>{t.l}</div>
                    </div>
                  ))}
                </div>
                {detail && <div style={{ fontSize: "0.68rem", color: "var(--c-muted)", marginTop: "0.6rem" }}>遊戲：{detail}(從現在開始累計)</div>}
              </div>
            );
          })()}
          <div style={{ display: "flex", gap: "0.6rem", marginBottom: "1.1rem" }}>
            <div style={{ flex: 1, background: "var(--c-primaryTint2)", borderRadius: "0.9rem", padding: "0.9rem 0.7rem", textAlign: "center" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.3rem", color: "var(--c-primaryDeep)" }}>
                <Flame size={16} />
                <span style={{ fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", fontWeight: 700, fontSize: "1.15rem" }}>{streak}</span>
              </div>
              <div style={{ fontSize: "0.65rem", color: "var(--c-muted)", marginTop: "0.2rem" }}>連續打卡天數</div>
            </div>
            <div style={{ flex: 1, background: "var(--c-blk3Bg)", borderRadius: "0.9rem", padding: "0.9rem 0.7rem", textAlign: "center" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.3rem", color: "var(--c-blk3Text)" }}>
                <Sparkles size={16} />
                <span style={{ fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", fontWeight: 700, fontSize: "1.15rem" }}>{points}</span>
              </div>
              <div style={{ fontSize: "0.65rem", color: "var(--c-muted)", marginTop: "0.2rem" }}>目前點數</div>
            </div>
          </div>

          <div
            role="status"
            style={{
              width: "100%",
              padding: "0.9rem",
              borderRadius: "0.8rem",
              background: checkedInToday ? "var(--c-primaryTint2)" : "var(--c-surface2)",
              color: checkedInToday ? "var(--c-primaryDeep)" : "var(--c-ink2)",
              fontWeight: 700,
              fontSize: "0.9rem",
              lineHeight: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.4rem",
              textAlign: "center",
              boxSizing: "border-box",
              marginBottom: "1.3rem",
            }}
          >
            {checkedInToday ? (
              <React.Fragment>
                <Check size={16} /> 今天已經自動打卡囉!
              </React.Fragment>
            ) : (
              <React.Fragment>
                <Flame size={16} /> 完成任一個小關卡，就會自動打卡(+{POINTS_CHECKIN} 點)
              </React.Fragment>
            )}
          </div>

          <div style={{ fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontWeight: 600, fontSize: "0.95rem", color: "var(--c-ink)", marginBottom: "0.6rem" }}>
            {monthLabel}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "0.35rem", marginBottom: "0.3rem" }}>
            {["一", "二", "三", "四", "五", "六", "日"].map((w) => (
              <div key={w} style={{ textAlign: "center", fontSize: "0.65rem", color: "var(--c-muted2)", fontWeight: 600 }}>
                {w}
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "0.35rem", marginBottom: "1.4rem" }}>
            {cells.map((d, i) => {
              if (d === null) return <div key={`blank-${i}`} />;
              const dateStr = `${year}-${pad2(monthIdx0 + 1)}-${pad2(d)}`;
              const isToday = dateStr === today;
              const checked = !!checkins[dateStr];
              return (
                <div
                  key={dateStr}
                  style={{
                    aspectRatio: "1",
                    borderRadius: "0.5rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.72rem",
                    fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace",
                    fontWeight: checked || isToday ? 700 : 400,
                    background: checked ? "#B98A2E" : "var(--c-surface)",
                    color: checked ? "#2B2116" : isToday ? "var(--c-primary)" : "var(--c-muted2)",
                    border: isToday && !checked ? "1.5px solid var(--c-primary)" : "1.5px solid transparent",
                    boxSizing: "border-box",
                  }}
                >
                  {d}
                </div>
              );
            })}
          </div>

          {totalLockedChapters > 0 && (
            <div style={{ background: "var(--c-surface)", borderRadius: "0.9rem", padding: "0.9rem 1rem", fontSize: "0.78rem", color: "var(--c-ink2)", lineHeight: 1.6 }}>
              {points >= CHAPTER_UNLOCK_POINTS ? (
                <React.Fragment>
                  目前點數已經夠解鎖新章節了!到「分級」地圖挑一個上鎖的大關，花{" "}
                  <strong style={{ color: GOLD_TEXT }}>{CHAPTER_UNLOCK_POINTS} 點</strong> 就能解鎖。
                </React.Fragment>
              ) : (
                <React.Fragment>
                  還差 <strong style={{ color: GOLD_TEXT }}>{CHAPTER_UNLOCK_POINTS - points} 點</strong> 就能解鎖下一個大關(每個大關固定 {CHAPTER_UNLOCK_POINTS} 點，目前還有 {totalLockedChapters} 個大關待解鎖)。
                </React.Fragment>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------
  // Screen: LESSON (teach the 10 words before quiz)
  // ---------------------------------------------------------------------
  if (screen === "lesson" && activeStage) {
    const lessonTitle =
      activeStage.kind === "mistake" || activeStage.kind === "plural"
        ? activeStage.stageLabel
        : `${info.label} · ${activeStage.stageLabel}`;
    return (
      <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "9.5rem" }}>
        <TopBar title={lessonTitle} onBack={backToMap} />
        {activeStage.kind === "plural" && (
          <div style={{ padding: "0 1.25rem 0.7rem" }}>
            <div style={{ background: "var(--c-soft2)", borderRadius: "0.9rem", padding: "1rem 1.1rem", fontSize: "0.8rem", color: "var(--c-ink3)", lineHeight: 1.6 }}>
              <strong>複數規則小提醒：</strong> 字尾是母音(a/e/i/o/u)→ 加 -s;字尾是子音 → 加 -es;字尾是
              -z → 改成 -ces(例如 lápiz → lápices)。以下是這一關可以練習複數的單字：
            </div>
          </div>
        )}
        <div style={{ padding: "0 1.25rem", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
          {activeStage.words.map((w, i) => (
            <div
              key={i}
              style={{
                background: "var(--c-surface)",
                borderRadius: "0.9rem",
                padding: "1rem 1.1rem",
                position: "relative",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "0.3rem", flexWrap: "wrap" }}>
                  <span
                    style={{
                      fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
                      fontStyle: "italic",
                      fontWeight: 500,
                      fontSize: "1.3rem",
                      color: "var(--c-ink)",
                    }}
                  >
                    {w.es}
                  </span>
                  <GenderBadge word={w} />
                  <CognateHint word={w} />
                </div>
                <div style={{ display: "flex", gap: "0.4rem" }}>
                  <button
                    onClick={() => setPluralPopup(w)}
                    style={{
                      background: "none",
                      border: "1px solid var(--c-border)",
                      borderRadius: "9999px",
                      width: "1.7rem",
                      height: "1.7rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--c-muted)",
                      cursor: "pointer",
                    }}
                  >
                    <Info size={12} />
                  </button>
                  <button
                    onClick={() => speak(w.es)}
                    style={{
                      background: "none",
                      border: "1px solid var(--c-border)",
                      borderRadius: "9999px",
                      width: "1.7rem",
                      height: "1.7rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--c-muted)",
                      cursor: "pointer",
                    }}
                  >
                    <Volume2 size={12} />
                  </button>
                </div>
              </div>
              <div style={{ color: "var(--c-muted)", fontSize: "0.75rem", marginTop: "0.15rem" }}>{w.pos}</div>
              <div style={{ fontSize: "1rem", fontWeight: 600, color: "var(--c-ink)", marginTop: "0.5rem" }}>{w.zh}</div>
              {activeStage.kind === "plural" && w.plural && (
                <div style={{ fontSize: "0.8rem", color: GOLD_TEXT, marginTop: "0.35rem" }}>
                  複數：{w.gender === "f" ? "las " : "los "}
                  {w.plural}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* v4.8.1 fix: the skip-listening toggle used to sit in normal page
            flow AFTER all 10 word cards, so on most screens it was pushed
            below the fold — invisible unless the user scrolled all the way
            down past the whole word list, even though the fixed "開始測驗"
            button right next to it was always on-screen. Moved it into the
            same fixed footer as the button so it's always visible together,
            no scrolling required. */}
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "0.9rem 1.25rem 1.4rem",
            background: "linear-gradient(to top, var(--c-bg) 75%, transparent)",
          }}
        >
          <React.Fragment>
              {activeStage.kind !== "plural" && (
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    fontSize: "0.8rem",
                    color: "var(--c-muted)",
                    cursor: "pointer",
                    marginBottom: "0.6rem",
                    background: "var(--c-surface)",
                    border: "1px solid var(--c-line)",
                    borderRadius: "0.6rem",
                    padding: "0.5rem",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={skipListening}
                    onChange={(e) => setSkipListening(e.target.checked)}
                  />
                  跳過聽力題
                </label>
              )}
              <button
                onClick={startQuiz}
                style={{
                  width: "100%",
                  padding: "0.9rem",
                  borderRadius: "0.8rem",
                  border: "none",
                  background: "var(--c-primary)",
                  color: "var(--c-onFill)",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.4rem",
                  cursor: "pointer",
                  boxSizing: "border-box",
                }}
              >
                <Play size={16} /> {activeStage.kind === "plural" ? "開始複數測驗" : `開始測驗(${activeStage.words.length * 2 + activeStage.words.filter(hasGenderQuestion).length} 題)`}
              </button>
            </React.Fragment>
        </div>

        {pluralPopup && (
          <div
            onClick={() => setPluralPopup(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.55)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "2rem",
              zIndex: 50,
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                background: "var(--c-surface)",
                borderRadius: "1rem",
                padding: "1.5rem",
                width: "100%",
                maxWidth: "20rem",
                textAlign: "center",
              }}
            >
              {pluralPopup.plural && (
                <React.Fragment>
                  <div style={{ fontSize: "0.8rem", color: "var(--c-muted)" }}>複數形式</div>
                  <div
                    style={{
                      fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
                      fontStyle: "italic",
                      fontWeight: 600,
                      fontSize: "1.6rem",
                      color: "var(--c-ink)",
                      marginTop: "0.4rem",
                    }}
                  >
                    {pluralPopup.gender === "f" ? "las " : "los "}
                    {pluralPopup.plural}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--c-muted2)", marginTop: "0.5rem" }}>
                    單數：{pluralPopup.gender === "f" && !takesElFeminine(pluralPopup) ? "la " : "el "}
                    {pluralPopup.es}
                    {takesElFeminine(pluralPopup) ? "(陰性,單數用 el)" : ""}
                  </div>
                </React.Fragment>
              )}
              {pluralPopup.note && (
                <div style={{ fontSize: "0.72rem", color: GOLD_TEXT, marginTop: pluralPopup.plural ? "0.6rem" : 0 }}>
                  ※ {pluralPopup.note}
                </div>
              )}
              {pluralPopup.ex && (
                <div
                  style={{
                    marginTop: pluralPopup.plural || pluralPopup.note ? "1rem" : 0,
                    paddingTop: pluralPopup.plural || pluralPopup.note ? "1rem" : 0,
                    borderTop: pluralPopup.plural || pluralPopup.note ? "1px solid var(--c-line2)" : "none",
                  }}
                >
                  <div style={{ fontSize: "0.8rem", color: "var(--c-muted)" }}>例句</div>
                  <div
                    style={{
                      fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
                      fontStyle: "italic",
                      fontSize: "1rem",
                      color: "var(--c-ink)",
                      marginTop: "0.45rem",
                      lineHeight: 1.5,
                    }}
                  >
                    {pluralPopup.ex}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--c-muted)", marginTop: "0.35rem" }}>{pluralPopup.exZh}</div>
                </div>
              )}
              <button
                onClick={() => setPluralPopup(null)}
                style={{
                  marginTop: "1rem",
                  width: "100%",
                  padding: "0.55rem",
                  borderRadius: "0.6rem",
                  border: "none",
                  background: "var(--c-ink)",
                  color: "var(--c-onInk)",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                關閉
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---------------------------------------------------------------------
  // Screen: QUIZ
  // ---------------------------------------------------------------------
  if (screen === "quiz" && quizState) {
    const q = quizState.questions[quizState.qIndex];
    const progressPct = Math.round((quizState.qIndex / quizState.questions.length) * 100);
    const quizTitle =
      activeStage.kind === "mistake" || activeStage.kind === "plural"
        ? `${activeStage.stageLabel} · 測驗`
        : `${info.label} · 測驗`;

    let promptNode = null;
    let optionsNode = null;

    // v4.44.0: 拼寫題(單數、複數共用)的按鈕。沒輸入時不能送出，避免誤觸就算錯；
    // 真的想不起來，用下面的「想不起來，看答案」，照答錯處理。
    const blankSpelling = isBlankAnswer(quizState.inputValue);
    const spellingButtons = !quizState.showFeedback && (
      <React.Fragment>
        <button
          onClick={submitSpelling}
          disabled={blankSpelling}
          style={{
            marginTop: "0.8rem",
            width: "100%",
            padding: "0.75rem",
            borderRadius: "0.7rem",
            border: "none",
            background: "var(--c-primary)",
            color: "var(--c-onFill)",
            fontWeight: 700,
            cursor: blankSpelling ? "default" : "pointer",
            opacity: blankSpelling ? 0.45 : 1,
          }}
        >
          送出答案
        </button>
        {blankSpelling && (
          <button
            onClick={() => submitAnswer(false)}
            style={{
              marginTop: "0.4rem",
              width: "100%",
              padding: "0.7rem",
              border: "none",
              background: "transparent",
              color: "var(--c-muted)",
              fontSize: "0.85rem",
              textDecoration: "underline",
              cursor: "pointer",
            }}
          >
            想不起來，看答案
          </button>
        )}
      </React.Fragment>
    );

    if (q.type === "zh2es") {
      promptNode = (
        <div style={{ fontSize: "1.5rem", fontWeight: 600, color: "var(--c-ink)" }}>{q.word.zh}</div>
      );
      // v4.8.0 item ①: every option here IS a Spanish word the user might
      // want to hear, so each gets its own small speaker button alongside
      // the main choice button (kept as a separate sibling button, not
      // nested inside it — a <button> can't contain another <button>).
      optionsNode = q.options.map((opt, i) => {
        const isCorrect = opt.es === q.word.es;
        const isSelected = quizState.selectedIndex === i;
        const showState = quizState.showFeedback && (isSelected || isCorrect);
        return (
          <div key={i} style={{ display: "flex", gap: "0.5rem", alignItems: "stretch" }}>
            <div style={{ flex: 1 }}>
              <OptionButton onClick={() => chooseOption(i)} showState={showState} isCorrect={isCorrect} isSelected={isSelected}>
                {opt.es}
              </OptionButton>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                speak(opt.es);
              }}
              aria-label="播放發音"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "2.6rem",
                borderRadius: "0.75rem",
                border: "none",
                background: "var(--c-line2)",
                color: "var(--c-muted)",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <Volume2 size={14} />
            </button>
          </div>
        );
      });
    } else if (q.type === "es2zh") {
      promptNode = (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div style={{ fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontStyle: "italic", fontWeight: 500, fontSize: "1.7rem", color: "var(--c-ink)" }}>
              {q.word.es}
            </div>
            <button
              onClick={() => speak(q.word.es)}
              aria-label="播放發音"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "2.1rem",
                height: "2.1rem",
                borderRadius: "9999px",
                border: "none",
                background: "var(--c-line2)",
                color: "var(--c-muted)",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <Volume2 size={16} />
            </button>
          </div>
          <div style={{ fontSize: "0.8rem", color: "var(--c-muted)", marginTop: "0.2rem" }}>
            {q.word.pos}
            <GenderBadge word={q.word} />
          </div>
        </div>
      );
      optionsNode = q.options.map((opt, i) => {
        const isCorrect = opt.es === q.word.es;
        const isSelected = quizState.selectedIndex === i;
        const showState = quizState.showFeedback && (isSelected || isCorrect);
        return (
          <OptionButton key={i} onClick={() => chooseOption(i)} showState={showState} isCorrect={isCorrect} isSelected={isSelected}>
            {opt.zh}
          </OptionButton>
        );
      });
    } else if (q.type === "audio2zh") {
      promptNode = (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.6rem" }}>
          <button
            onClick={() => speak(q.word.es)}
            aria-label="播放發音"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.5rem",
              background: "var(--c-line2)",
              border: "none",
              borderRadius: "9999px",
              width: "5rem",
              height: "5rem",
              justifyContent: "center",
              margin: "0 auto",
              cursor: "pointer",
              color: "var(--c-muted)",
            }}
          >
            <Volume2 size={26} />
          </button>
          {quizState.showFeedback && (
            <div
              style={{
                fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
                fontStyle: "italic",
                fontWeight: 500,
                fontSize: "1.3rem",
                color: "var(--c-ink)",
              }}
            >
              {q.word.es}
            </div>
          )}
        </div>
      );
      optionsNode = q.options.map((opt, i) => {
        const isCorrect = opt.es === q.word.es;
        const isSelected = quizState.selectedIndex === i;
        const showState = quizState.showFeedback && (isSelected || isCorrect);
        return (
          <OptionButton key={i} onClick={() => chooseOption(i)} showState={showState} isCorrect={isCorrect} isSelected={isSelected}>
            {opt.zh}
          </OptionButton>
        );
      });
    } else if (q.type === "spelling") {
      // v4.18.0 item①: spelling questions used to show only the Chinese
      // meaning with no audio hint at all, which made them noticeably harder
      // than every other question type (nothing to listen to before typing).
      // Add a speaker button that plays the target word's pronunciation —
      // available before AND after answering, same as the other types.
      promptNode = (
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
            <div style={{ fontSize: "1.3rem", fontWeight: 600, color: "var(--c-ink)" }}>{q.word.zh}</div>
            <button
              onClick={() => speak(q.word.es)}
              aria-label="播放發音"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "2.1rem",
                height: "2.1rem",
                borderRadius: "9999px",
                border: "none",
                background: "var(--c-line2)",
                color: "var(--c-muted)",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <Volume2 size={16} />
            </button>
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--c-muted)", marginTop: "0.2rem" }}>拼出西班牙文(可先聽發音)</div>
        </div>
      );
      const isCorrect = quizState.showFeedback && checkSpellingAnswer(quizState.inputValue, q.word.es);
      optionsNode = (
        <div>
          <input
            ref={spellingInputRef}
            type="text"
            value={quizState.inputValue}
            disabled={quizState.showFeedback}
            onChange={(e) => setQuizState((prev) => ({ ...prev, inputValue: e.target.value }))}
            placeholder="輸入西班牙文…(英文鍵盤打法也可以)"
            style={{
              width: "100%",
              padding: "0.8rem 1rem",
              borderRadius: "0.7rem",
              border: `1.5px solid ${quizState.showFeedback ? (isCorrect ? "#7D9471" : "#C0392B") : "var(--c-line)"}`,
              background: "var(--c-surface)",
              color: "var(--c-ink)",
              fontSize: "1rem",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
          {!quizState.showFeedback && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.6rem" }}>
              {SPECIAL_CHARS.map((char) => (
                <button
                  key={char}
                  type="button"
                  onClick={() => insertSpecialChar(char)}
                  style={{
                    width: "2.1rem",
                    height: "2.1rem",
                    borderRadius: "0.5rem",
                    border: "1px solid var(--c-line3)",
                    background: "var(--c-soft)",
                    color: "var(--c-primaryText)",
                    fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
                    fontSize: "1rem",
                    cursor: "pointer",
                  }}
                >
                  {char}
                </button>
              ))}
            </div>
          )}
          {quizState.showFeedback && (
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.6rem" }}>
              <button
                onClick={() => speak(q.word.es)}
                aria-label="播放發音"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "2.1rem",
                  height: "2.1rem",
                  borderRadius: "9999px",
                  border: "none",
                  background: "var(--c-line2)",
                  color: "var(--c-muted)",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <Volume2 size={14} />
              </button>
              {!isCorrect && (
                <div style={{ fontSize: "0.85rem", color: "var(--c-errText)" }}>
                  正確答案：<strong>{q.word.es}</strong>
                </div>
              )}
            </div>
          )}
          {spellingButtons}
        </div>
      );
    } else if (q.type === "gender") {
      // v4.8.0 item ⑦: gender (el/la) question, added on top of the base 20
      // questions once per gendered word in the stage.
      promptNode = (
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
            <div style={{ fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontStyle: "italic", fontWeight: 500, fontSize: "1.7rem", color: "var(--c-ink)" }}>
              {q.word.es}
            </div>
            <button
              onClick={() => speak(q.word.es)}
              aria-label="播放發音"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "2.1rem",
                height: "2.1rem",
                borderRadius: "9999px",
                border: "none",
                background: "var(--c-line2)",
                color: "var(--c-muted)",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <Volume2 size={16} />
            </button>
          </div>
          <div style={{ fontSize: "0.8rem", color: "var(--c-muted)", marginTop: "0.2rem" }}>
            {q.word.zh} · 這個字是陽性還是陰性？
          </div>
        </div>
      );
      optionsNode = q.options.map((g, i) => {
        const isCorrect = g === q.word.gender;
        const isSelected = quizState.selectedIndex === i;
        const showState = quizState.showFeedback && (isSelected || isCorrect);
        return (
          <OptionButton key={i} onClick={() => chooseOption(i)} showState={showState} isCorrect={isCorrect} isSelected={isSelected}>
            {g === "m" ? "el(陽性)" : "la(陰性)"}
          </OptionButton>
        );
      });
    } else if (q.type === "pluralChoice") {
      // v4.8.0 item ⑧: plural sub-stage question — shown the singular form,
      // pick its correct plural among distractors from other plural-eligible
      // words in this same stage.
      promptNode = (
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
            <div style={{ fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontStyle: "italic", fontWeight: 500, fontSize: "1.7rem", color: "var(--c-ink)" }}>
              {q.word.es}
            </div>
            <button
              onClick={() => speak(q.word.es)}
              aria-label="播放發音"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "2.1rem",
                height: "2.1rem",
                borderRadius: "9999px",
                border: "none",
                background: "var(--c-line2)",
                color: "var(--c-muted)",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <Volume2 size={16} />
            </button>
          </div>
          <div style={{ fontSize: "0.8rem", color: "var(--c-muted)", marginTop: "0.2rem" }}>{q.word.zh} · 它的複數形式是？</div>
        </div>
      );
      optionsNode = q.options.map((opt, i) => {
        const isCorrect = opt.es === q.word.es;
        const isSelected = quizState.selectedIndex === i;
        const showState = quizState.showFeedback && (isSelected || isCorrect);
        return (
          <OptionButton key={i} onClick={() => chooseOption(i)} showState={showState} isCorrect={isCorrect} isSelected={isSelected}>
            {opt.plural}
          </OptionButton>
        );
      });
    } else if (q.type === "pluralSpelling") {
      // v4.17.0 item ②: plural sub-stage spelling question — shown the
      // singular form, type out its plural form directly (no article, no
      // options). Reuses the same spelling-input UI/logic as the main
      // "spelling" question type, just checked against q.word.plural instead
      // of q.word.es (see submitSpelling above).
      promptNode = (
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
            <div style={{ fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontStyle: "italic", fontWeight: 500, fontSize: "1.7rem", color: "var(--c-ink)" }}>
              {q.word.es}
            </div>
            <button
              onClick={() => speak(q.word.es)}
              aria-label="播放發音"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "2.1rem",
                height: "2.1rem",
                borderRadius: "9999px",
                border: "none",
                background: "var(--c-line2)",
                color: "var(--c-muted)",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <Volume2 size={16} />
            </button>
          </div>
          <div style={{ fontSize: "0.8rem", color: "var(--c-muted)", marginTop: "0.2rem" }}>{q.word.zh} · 拼出它的複數形式</div>
        </div>
      );
      const isCorrect = quizState.showFeedback && checkSpellingAnswer(quizState.inputValue, q.word.plural);
      optionsNode = (
        <div>
          <input
            ref={spellingInputRef}
            type="text"
            value={quizState.inputValue}
            disabled={quizState.showFeedback}
            onChange={(e) => setQuizState((prev) => ({ ...prev, inputValue: e.target.value }))}
            placeholder="輸入西班牙文複數形式…(英文鍵盤打法也可以)"
            style={{
              width: "100%",
              padding: "0.8rem 1rem",
              borderRadius: "0.7rem",
              border: `1.5px solid ${quizState.showFeedback ? (isCorrect ? "#7D9471" : "#C0392B") : "var(--c-line)"}`,
              background: "var(--c-surface)",
              color: "var(--c-ink)",
              fontSize: "1rem",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
          {!quizState.showFeedback && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.6rem" }}>
              {SPECIAL_CHARS.map((char) => (
                <button
                  key={char}
                  type="button"
                  onClick={() => insertSpecialChar(char)}
                  style={{
                    width: "2.1rem",
                    height: "2.1rem",
                    borderRadius: "0.5rem",
                    border: "1px solid var(--c-line3)",
                    background: "var(--c-soft)",
                    color: "var(--c-primaryText)",
                    fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
                    fontSize: "1rem",
                    cursor: "pointer",
                  }}
                >
                  {char}
                </button>
              ))}
            </div>
          )}
          {quizState.showFeedback && (
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.6rem" }}>
              <button
                onClick={() => speak(q.word.es)}
                aria-label="播放發音"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "2.1rem",
                  height: "2.1rem",
                  borderRadius: "9999px",
                  border: "none",
                  background: "var(--c-line2)",
                  color: "var(--c-muted)",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <Volume2 size={14} />
              </button>
              {!isCorrect && (
                <div style={{ fontSize: "0.85rem", color: "var(--c-errText)" }}>
                  正確答案：<strong>{q.word.plural}</strong>
                </div>
              )}
            </div>
          )}
          {spellingButtons}
        </div>
      );
    }

    return (
      <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif" }}>
        <TopBar title={quizTitle} onBack={backToMap} />
        <div style={{ padding: "0 1.25rem" }}>
          <div style={{ height: "0.4rem", background: "var(--c-surface)", borderRadius: "9999px", overflow: "hidden" }}>
            <div
              style={{
                height: "100%",
                width: `${progressPct}%`,
                background: info.color,
                transition: "width 0.3s ease",
              }}
            />
          </div>
          <div style={{ fontSize: "0.72rem", color: "var(--c-muted2)", marginTop: "0.4rem" }}>
            第 {quizState.qIndex + 1} / {quizState.questions.length} 題 · 第 {quizState.attemptNumber} 次挑戰
            {quizState.attemptNumber >= 3 ? "(含拼寫題)" : ""}
          </div>
        </div>

        <div style={{ padding: "1.5rem 1.25rem" }}>
          <div
            style={{
              background: "var(--c-surface)",
              borderRadius: "1.1rem",
              padding: "2rem 1.4rem",
              minHeight: "9rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              marginBottom: "1.2rem",
            }}
          >
            {promptNode}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>{optionsNode}</div>

          {quizState.showFeedback && (
            <button
              onClick={nextQuestion}
              style={{
                marginTop: "1rem",
                width: "100%",
                padding: "0.8rem",
                borderRadius: "0.75rem",
                border: "none",
                background: quizState._wasCorrect ? OK_FILL : "#C0392B",
                color: "#FFFFFF",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.4rem",
              }}
            >
              {quizState._wasCorrect ? <Check size={16} /> : <X size={16} />}
              {quizState._wasCorrect ? "答對了!" : "答錯了"} · 下一題 →
            </button>
          )}
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------
  // Screen: MATCH(單字配對遊戲，v4.22.0合併回上個session已上線的功能)
  // ---------------------------------------------------------------------
  // 跟 quiz 畫面完全獨立的格線點選 UI,不是線性一題一題作答。左欄顯示中文
  // 意思、右欄顯示西班牙文，各自獨立打亂排序(leftOrder/rightOrder 在
  // startMatchGame 時就固定，配對成功後卡片留在原地變綠、不會重新排列)。
  if (screen === "match" && matchState) {
    const isWrong = (side, idx) =>
      !!matchState.wrongPair &&
      ((side === "left" && matchState.wrongPair.left === idx) || (side === "right" && matchState.wrongPair.right === idx));
    const isSelected = (side, idx) =>
      (side === "left" && matchState.selectedLeft === idx) || (side === "right" && matchState.selectedRight === idx);
    const isMatched = (idx) => matchState.matched.includes(idx);

    const cardStyleFor = (matched, wrong, selected) => {
      if (matched) return { bg: "var(--c-okBg)", border: "#7D9471", color: "var(--c-okText)" };
      if (wrong) return { bg: "#C0392B", border: "#96291D", color: "#FFFFFF" };
      if (selected) return { bg: "var(--c-primaryTint)", border: "var(--c-primary)", color: "var(--c-primaryDeep)" };
      return { bg: "var(--c-surface)", border: "var(--c-line)", color: "var(--c-ink)" };
    };

    const renderCard = (side, idx) => {
      const pair = matchState.pairs[idx];
      const matched = isMatched(idx);
      const wrong = isWrong(side, idx);
      const selected = isSelected(side, idx);
      const { bg, border, color } = cardStyleFor(matched, wrong, selected);
      const cardButton = (
        <button
          onClick={() => handleMatchTap(side, idx)}
          disabled={matched}
          style={{
            width: "100%",
            padding: "0.85rem 0.6rem",
            borderRadius: "0.75rem",
            border: `1.5px solid ${border}`,
            background: bg,
            color,
            fontSize: side === "right" ? "0.95rem" : "0.88rem",
            fontWeight: 600,
            fontStyle: side === "right" ? "italic" : "normal",
            fontFamily: side === "right" ? "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif" : "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
            cursor: matched ? "default" : "pointer",
            textAlign: "center",
            transition: "background 0.15s ease, border-color 0.15s ease",
          }}
        >
          {side === "left" ? pair.zh : pair.es}
        </button>
      );
      // 右欄(西班牙文)比照全站慣例，額外附一顆發音鈕(答題前後都能聽)。
      if (side === "right") {
        return (
          <div key={`right-${idx}`} style={{ display: "flex", gap: "0.35rem", alignItems: "stretch" }}>
            <div style={{ flex: 1 }}>{cardButton}</div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                speak(pair.es);
              }}
              aria-label="播放發音"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "2.3rem",
                borderRadius: "0.65rem",
                border: "none",
                background: "var(--c-line2)",
                color: "var(--c-muted)",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <Volume2 size={14} />
            </button>
          </div>
        );
      }
      return <div key={`left-${idx}`}>{cardButton}</div>;
    };

    return (
      <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "3rem" }}>
        <TopBar title="單字配對遊戲" onBack={backToMap} />
        <div style={{ padding: "0 1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", color: "var(--c-okText)", fontWeight: 700, fontSize: "0.85rem" }}>
              <Sparkles size={15} />
              連擊次數：{matchState.combo}
            </div>
            <div style={{ fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", fontSize: "0.8rem", color: "var(--c-muted)", fontWeight: 600 }}>
              已配對 {matchState.matched.length} / {matchState.pairs.length}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {matchState.leftOrder.map((idx) => renderCard("left", idx))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {matchState.rightOrder.map((idx) => renderCard("right", idx))}
            </div>
          </div>

          <div style={{ marginTop: "1.2rem", fontSize: "0.75rem", color: "var(--c-muted2)", textAlign: "center" }}>
            左邊選一個中文意思，右邊選對應的西班牙文，配對正確會自動鎖定
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------
  // Screen: RESULT
  // ---------------------------------------------------------------------
  if (screen === "result" && resultData) {
    const tier = masteryTier(resultData.accuracy);
    // v4.22.0(合併回配對遊戲): 配對遊戲的結算數據跟一般測驗形狀不太一樣
    // (沒有「第幾次挑戰」這種概念，但多了「最高連擊」)，用同一個結算
    // 畫面框架，只是中間這排統計數字依 activeStage.kind 換一組內容。
    const isMatchResult = activeStage?.kind === "match";
    const statItems = isMatchResult
      ? [
          { label: "配對組數", value: `${resultData.correct}/${MATCH_PAIR_COUNT}` },
          { label: "正確率", value: `${resultData.accuracy}%` },
          { label: "最高連擊", value: `${resultData.bestCombo ?? 0}` },
        ]
      : [
          { label: "答對", value: `${resultData.correct}/${resultData.total}` },
          { label: "正確率", value: `${resultData.accuracy}%` },
          { label: "第幾次挑戰", value: resultData.attemptNumber },
        ];
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "var(--c-bg)",
          fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
        }}
      >
        <div
          style={{
            background: "var(--c-surface)",
            borderRadius: "1.2rem",
            padding: "2.2rem 1.6rem",
            width: "100%",
            maxWidth: "22rem",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontWeight: 600, fontSize: "1.3rem", color: "var(--c-ink)" }}>
            本關結算
          </div>
          <div style={{ marginTop: "1rem", display: "flex", justifyContent: "center", gap: "0.2rem" }}>
            {[0, 1, 2].map((i) => (
              <Star key={i} size={26} fill={i < tier.stars ? tier.color : "none"} stroke={i < tier.stars ? tier.color : "var(--c-border)"} />
            ))}
          </div>
          <div style={{ fontSize: "0.9rem", color: tier.color, fontWeight: 700, marginTop: "0.4rem" }}>{tier.label}</div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.6rem", marginTop: "1.4rem" }}>
            {statItems.map((s) => (
              <div key={s.label} style={{ background: "var(--c-surface2)", borderRadius: "0.7rem", padding: "0.7rem 0.4rem" }}>
                <div style={{ fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", fontWeight: 700, fontSize: "1.05rem", color: "var(--c-ink)" }}>
                  {s.value}
                </div>
                <div style={{ fontSize: "0.62rem", color: "var(--c-muted)", marginTop: "0.1rem" }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* v4.22.0(合併回配對遊戲): 配對遊戲(跟原本的每日隨堂測驗一樣)
              只能玩一次(當天)，沒有「再玩一次」的意義(不會再拿到點數，
              也沒有對應的教學卡畫面可以重新進入)，所以這個按鈕只在非
              match 的情況才顯示。 */}
          {activeStage?.kind !== "match" && (
            <button
              onClick={replayStage}
              style={{
                marginTop: "1.6rem",
                width: "100%",
                padding: "0.8rem",
                borderRadius: "0.75rem",
                border: "none",
                background: "var(--c-ink)",
                color: "var(--c-onInk)",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.4rem",
              }}
            >
              <RotateCcw size={15} /> 再玩一次
            </button>
          )}
          <button
            onClick={backToMap}
            style={{
              marginTop: activeStage?.kind === "match" ? "1.6rem" : "0.6rem",
              width: "100%",
              padding: "0.8rem",
              borderRadius: "0.75rem",
              border: "1px solid var(--c-border)",
              background: "transparent",
              color: "var(--c-muted)",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            返回關卡地圖
          </button>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------
  // Screen: INFO (App 說明 / 關於)
  // ---------------------------------------------------------------------
  if (screen === "info") {
    // v4.39.0: 說明段落預設收合，點標題展開；配色、怎麼玩、進度備份、版本維持展開。
    const Section = ({ title, children, fold }) => {
      const titleStyle = { fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontWeight: 600, fontSize: "0.95rem", color: "var(--c-ink)" };
      const body = <div style={{ fontSize: "0.8rem", color: "var(--c-ink2)", lineHeight: 1.75, marginTop: "0.5rem" }}>{children}</div>;
      const box = { background: "var(--c-surface)", borderRadius: "0.9rem", padding: "1.1rem 1.15rem", marginBottom: "0.9rem" };
      if (fold) {
        return (
          <details style={box}>
            <summary style={{ ...titleStyle, cursor: "pointer", minHeight: "1.5rem" }}>{title}</summary>
            {body}
          </details>
        );
      }
      return (
        <div style={box}>
          <div style={titleStyle}>{title}</div>
          {body}
        </div>
      );
    };
    return (
      <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "3rem" }}>
        <TopBar title="配色與設定" onBack={backToMap} />
        <div style={{ padding: "0 1.25rem" }}>
          <Section title="🎨 配色・選一個今天的心情">
            {[{ label: "淺色", dark: false }, { label: "深色", dark: true }].map((grp) => (
              <div key={grp.label}>
                <div style={{ fontSize: "0.72rem", color: "var(--c-muted)", margin: "0.9rem 0 0.4rem" }}>{grp.label}</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.55rem" }}>
                  {COLOR_THEME_LIST.filter((t) => !!t.roles.dark === grp.dark).map((t) => {
                    const on = t.key === colorTheme;
                    return (
                      <button
                        key={t.key}
                        onClick={() => setColorTheme(applyColorTheme(t.key))}
                        aria-pressed={on}
                        style={{
                          padding: "0.55rem 0.4rem 0.5rem",
                          borderRadius: "0.75rem",
                          border: on ? `2px solid ${t.roles.ink}` : `1px solid ${t.roles.line}`,
                          background: t.roles.bg,
                          cursor: "pointer",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "0.35rem",
                        }}
                      >
                        <span style={{ display: "flex", width: "100%", height: "1.6rem", borderRadius: "0.45rem", overflow: "hidden", border: `1px solid ${t.roles.line}` }}>
                          <span style={{ flex: 2, background: t.roles.surface }} />
                          <span style={{ flex: 1, background: t.roles.primary }} />
                          <span style={{ flex: 1, background: t.roles.primaryLight }} />
                          <span style={{ flex: 1, background: t.roles.ink }} />
                        </span>
                        <span style={{ fontSize: "0.72rem", fontWeight: on ? 700 : 500, color: t.roles.ink, textAlign: "center", lineHeight: 1.25 }}>
                          {on ? "✓ " : ""}
                          {t.name}
                        </span>
                        <span style={{ fontSize: "0.65rem", color: t.roles.muted }}>{t.mood}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </Section>

          <Section title="📖 怎麼玩">
            ① 首頁選「分級」(A1–B2)或「主題」，每 10 個字一關，先看單字卡再做測驗。
            <br />
            ② 隔幾天關卡會亮紅點「該複習了」，回來重測記得更牢。
            <br />
            ③ 每天完成一關自動打卡、拿點數，點數可以解鎖更多單字。
            <br />
            ④ 圖書館查發音和文法規則，遊戲區練文法題。
            <br />
            下面幾段是詳細規則，點標題展開。
          </Section>

          <Section title="🔁 間隔重複複習" fold>
            每個小關卡第一次學習並完成測驗後(視為「第 1 天」),App
            會在關卡地圖上用紅點與文字標記提醒你：第 2 天、第 3 天、第 7 天、第 14 天各回來複習一次(在到期日「當天或之後」重新測驗該關卡才算完成一次複習，提前重玩不會影響排程)。
            <br />
            <br />
            隔很久才回來也沒關係：補複習一次後，下一次會從那天往後排，不會同一天要你連續複習好幾次。
            <br />
            <br />
            這個提醒只會顯示在 App 畫面裡(關卡會標示「🔔
            該複習了」),App 目前不會發送通知——請養成定期打開 App 看看有沒有關卡該複習的習慣。關卡沒有鎖定機制，任何時候都可以自由重玩、複習。
          </Section>

          <Section title="✏️ 測驗小技巧" fold>
            答錯的字會在同一次測驗中稍後重新出現一次(最多重考 2
            次、總共最多考 3 次，答對就不會再出現),讓當次測驗多一點加強練習，不會計入或取代原本的題目。
            <br />
            <br />
            拼寫題不看重音和標點，少打 ¿ ? 也算對。
            <br />
            <br />
            聽力題(聽音辨義)出現時會自動播放一次發音；如果不方便開音效，也可以在關卡開始前勾選「跳過聽力題」——這個設定只在當次測驗有效，不會被記住。
            <br />
            <br />
            有些關卡完成第 3 天複習後，關卡地圖上會直接多出一個「✨ N-los/las」的複數練習關卡，可以額外練習這批單字的複數形式(教學 + 測驗),這是獨立的加強練習，不影響主要的複習排程。
          </Section>

          <Section title="📕 錯題本與錯題關卡" fold>
            當某個關卡「第 14 天」的複習測驗中答錯某些字，那些字會自動被收錄進「錯題本」，並出現在「錯題本」分頁裡，以每
            10 個字一組形成獨立的錯題複習關卡。
            <br />
            <br />
            錯題關卡本身也依照同樣的第 2 / 3 / 7 / 14 天規律提醒複習；如果一個錯題在它自己的第 14
            天複習時終於答對了，就會從錯題本「畢業」移除，不再出現；如果仍然答錯，則會重新從今天開始計算下一輪 2 / 3 / 7 /
            14 天循環，直到真正記熟為止。
          </Section>

          <Section title="🔥 打卡與點數" fold>
            點擊地圖上方的「連續 N 天 · 點數」小卡片可以打開打卡日曆。打卡是全自動的：每天完成一次小關卡測驗(不含錯題複習跟複數形子關卡),就會自動算作當天已打卡，並拿到 {POINTS_CHECKIN}{" "}
            點打卡點數；每次完成小關卡測驗另外再拿 {POINTS_STAGE_COMPLETE} 點，每次都算、沒有每日上限。
            <br />
            沒有手動打卡按鈕了——當天沒有完成任何關卡的話，那天就不會算打卡。
            <br />
            <br />
            連續打卡天數(streak)只要中斷一天就會歸零重新算；如果一整週(週一到週日)七天都有打卡，當週會額外拿到{" "}
            {POINTS_FULL_WEEK_BONUS} 點全勤獎勵。
            <br />
            <br />
            點數用來解鎖章節：每個分級(A1/A2/B1/B2)的第一個大關(前100字)永遠免費，第二個大關開始，每個大關都要花{" "}
            {CHAPTER_UNLOCK_POINTS} 點手動解鎖——點選上鎖的大關標籤會跳出確認畫面，點數夠的話按一下就解鎖，不會不小心手滑花掉。「主題」分頁的內容不受點數限制，任何時候都能自由練習。
            <br />
            <br />
            地圖上方打卡卡片下面的「單字配對遊戲」，每天可以挑戰一次，固定配對 {MATCH_PAIR_COUNT}{" "}
            組(優先抽錯題本跟今天待複習到期的字，不夠的話從其他已學過的字補滿),左邊中文、右邊西班牙文，點兩邊各一張卡片配對，全部配對成功可以拿 {POINTS_MATCH_GAME} 點，不影響任何關卡的複習排程。
          </Section>

          <Section title="📚 圖書館" fold>
            點首頁右上的「圖書館」可以打開「圖書館」，裡面是字母表、發音規則、人稱代名詞/所有格/反身代名詞/疑問詞的參考表，以及 ser 與 estar、反身動詞、職業與工作等文法規則卡。
          </Section>

          <Section title="🎮 遊戲區" fold>
            點首頁右上的「遊戲」可以打開「遊戲區」，裡面是 ser / estar、冠詞、一致性、反身動詞四個練習，以及把四類混在一起的「綜合小考」(20 題)。答錯的題目會在最後再出一次，每個練習每天第一次完成拿 10 點，綜合小考拿 20 點。
          </Section>

          <Section title="💾 資料儲存">
            所有學習進度、複習排程、錯題本，以及打卡紀錄跟點數，都只存在這支手機上，不會上傳到任何地方。
            <br />
            <br />
            換一台裝置、換一個瀏覽器、換網址，或清除瀏覽器資料/隱私瀏覽模式，都會讓紀錄消失。目前沒有雲端同步，所以要搬進度請用下面的「匯出／匯入」：換之前先按「匯出進度」存成檔案，到新的裝置打開 App,再按「匯入進度」選那個檔案，就能接著學。
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginTop: "0.8rem" }}>
              <button
                onClick={exportProgress}
                style={{ padding: "0.6rem 1rem", borderRadius: "0.7rem", border: "none", background: "var(--c-primary)", color: "var(--c-onFill)", fontWeight: 700, fontSize: "0.8rem", cursor: "pointer" }}
              >
                匯出進度
              </button>
              <label
                style={{ padding: "0.6rem 1rem", borderRadius: "0.7rem", border: "1px solid var(--c-border)", background: "transparent", color: "var(--c-ink)", fontWeight: 700, fontSize: "0.8rem", cursor: "pointer", display: "inline-block" }}
              >
                匯入進度
                <input type="file" accept="application/json,.json" onChange={handleImportFile} style={{ display: "none" }} />
              </label>
            </div>
            {importPreview && (
              <div style={{ marginTop: "0.8rem", padding: "0.8rem", borderRadius: "0.7rem", background: "var(--c-surface2)", color: "var(--c-ink)" }}>
                <div style={{ fontWeight: 700, marginBottom: "0.3rem" }}>確認要匯入嗎？</div>
                匯入檔：點數 {importPreview.data.points}、打卡 {Object.keys(importPreview.data.checkins).length} 天、玩過 {Object.keys(importPreview.data.progress).length} 個關卡
                {importPreview.exportedAt ? `(匯出時間 ${importPreview.exportedAt.slice(0, 10)})` : ""}。
                <br />
                這台裝置目前：點數 {points}、打卡 {Object.keys(checkins).length} 天、玩過 {Object.keys(progress).length} 個關卡。
                <br />
                匯入會「取代」目前的進度；匯入前會自動備份目前的進度。
                <div style={{ display: "flex", gap: "0.6rem", marginTop: "0.6rem" }}>
                  <button
                    onClick={confirmImport}
                    style={{ padding: "0.5rem 0.9rem", borderRadius: "0.6rem", border: "none", background: "var(--c-primary)", color: "var(--c-onFill)", fontWeight: 700, fontSize: "0.78rem", cursor: "pointer" }}
                  >
                    確認匯入
                  </button>
                  <button
                    onClick={() => setImportPreview(null)}
                    style={{ padding: "0.5rem 0.9rem", borderRadius: "0.6rem", border: "1px solid var(--c-border)", background: "transparent", color: "var(--c-ink)", fontWeight: 600, fontSize: "0.78rem", cursor: "pointer" }}
                  >
                    取消
                  </button>
                </div>
              </div>
            )}
            {transferMsg && (
              <div role="status" style={{ marginTop: "0.7rem", fontWeight: 600, color: transferMsg.kind === "ok" ? "var(--c-okText)" : "var(--c-errText)" }}>
                {transferMsg.kind === "ok" ? "✔ " : "⚠ "}
                {transferMsg.text}
              </div>
            )}
            {readBackup() && (
              <button
                onClick={restoreBackup}
                style={{ marginTop: "0.7rem", padding: "0.4rem 0.8rem", borderRadius: "0.6rem", border: "1px solid var(--c-border)", background: "transparent", color: "var(--c-muted)", fontWeight: 600, fontSize: "0.75rem", cursor: "pointer", display: "block" }}
              >
                還原到匯入之前的進度
              </button>
            )}
          </Section>

          <Section title="🔒 隱私權政策">
            本 App 不需要註冊，也不會上傳你的學習紀錄。完整說明請看政策頁：
            <br />
            <a href={PRIVACY_URL} style={{ display: "inline-block", padding: "0.6rem 0", color: "var(--c-primaryText)", fontWeight: 700 }}>
              查看隱私權政策
            </a>
          </Section>

          <Section title="🛠️ 版本資訊">
            目前版本：<strong>{APP_VERSION}</strong>
            <br />
            更新日期：{APP_UPDATED}
            <br />
            製作者：{APP_MAKER}
          </Section>

          <Section title="📝 更新紀錄" fold>
            {(changelogOpen ? CHANGELOG : CHANGELOG.slice(0, 1)).map((c, i) => (
              <div key={i} style={{ marginBottom: "0.7rem" }}>
                <div style={{ fontWeight: 700, color: "var(--c-ink)" }}>
                  {c.version} <span style={{ fontWeight: 400, color: "var(--c-muted2)" }}>· {c.date}</span>
                </div>
                <div>{c.notes}</div>
              </div>
            ))}
            <button
              onClick={() => setChangelogOpen((v) => !v)}
              style={{
                marginTop: "0.2rem",
                padding: "0.4rem 0.8rem",
                borderRadius: "0.6rem",
                border: "1px solid var(--c-border)",
                background: "transparent",
                color: "var(--c-muted)",
                fontWeight: 600,
                fontSize: "0.75rem",
                cursor: "pointer",
              }}
            >
              {changelogOpen ? "收合" : `展開查看全部 ${CHANGELOG.length} 筆更新紀錄`}
            </button>
          </Section>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------
  // Screen: LIBRARY (v4.20.0 改動G:圖書館大單元——字母表/發音規則/人稱
  // 代名詞/所有格/反身代名詞/疑問詞參考，純靜態內容，不涉及 SRS/計分。
  // 獨立於 mode(level/theme/mistake)之外的第四個畫面，不吃 bank/stages。
  // ---------------------------------------------------------------------
  // Screen: LIBRARY (v4.20.0 改動G,v4.21.0 改版H:圖書館大單元——字母表/
  // 發音規則/人稱代名詞/所有格/反身代名詞/疑問詞參考，純靜態內容，不涉及
  // SRS/計分。獨立於 mode(level/theme/mistake)之外的第四個畫面，不吃
  // bank/stages。
  //
  // v4.21.0 改版：原本 6 個 Section 一次全部往下捲，改成「兩排 pill 分類
  // 列表 → 點了切換成獨立內容頁」，比照主題頁籤的瀏覽邏輯。LIBRARY_TOPICS
  // 是這次改版新增的設定陣列，把「分類要顯示什麼」跟「怎麼渲染」分開，
  // 之後要調整分類順序/新增分類，改這個陣列就好，不用動下面的渲染邏輯。
  // ---------------------------------------------------------------------
  if (screen === "library") {
    const Section = ({ title, children }) => (
      <div style={{ background: "var(--c-surface)", borderRadius: "0.9rem", padding: "1.1rem 1.15rem", marginBottom: "0.9rem" }}>
        {title && (
          <div style={{ fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontWeight: 600, fontSize: "0.95rem", color: "var(--c-ink)", marginBottom: "0.5rem" }}>
            {title}
          </div>
        )}
        <div style={{ fontSize: "0.8rem", color: "var(--c-ink2)", lineHeight: 1.75 }}>{children}</div>
      </div>
    );
    const ParadigmTable = ({ rows, cols }) => (
      <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
        {rows.map((r) => (
          <div
            key={r.key}
            style={{
              display: "flex",
              alignItems: "center",
              background: "var(--c-surface2)",
              borderRadius: "0.6rem",
              padding: "0.45rem 0.7rem",
              gap: "0.5rem",
            }}
          >
            <div style={{ flex: "1.4", fontSize: "0.75rem", color: "var(--c-ink)" }}>{r.label}</div>
            {cols.map((c) => (
              <div
                key={c.key}
                style={{
                  flex: "1",
                  fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace",
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  color: "var(--c-primaryDeep)",
                  textAlign: "right",
                }}
              >
                {c.value(r)}
              </div>
            ))}
          </div>
        ))}
      </div>
    );

    // 分類設定：icon 用上面新增的線條圖示元件（取代 emoji），row 決定分成
    // 哪一排 pill（1 = 發音基礎，2 = 文法參考）。content 是一個 render
    // function，回傳該分類的內容（沿用原本各 Section 裡的內容，只是拆開）。
    // v4.23.0: 通用「規則卡」渲染——跟發音規則同樣的 title/body/examples 格式。
    // v4.33.0: 每一條規則一個色塊(四色輪流):左邊色條 + 淡底色，標題加粗，例子拆成小標籤，
    // 一眼就能分出「哪些字是同一組」。顏色全部跟著配色主題走。
    const RuleCards = ({ rules }) => (
      <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
        {rules.map((r, i) => {
          const n = (i % 4) + 1;
          return (
            <div
              key={i}
              style={{
                background: `var(--c-blk${n}Bg)`,
                boxShadow: `inset var(--c-blkBar) 0 0 var(--c-blk${n})`,
                border: "1px solid var(--c-blkLine)",
                borderRadius: "0.75rem",
                padding: "0.8rem 0.9rem 0.8rem 1.15rem",
              }}
            >
              <div style={{ fontWeight: 700, color: `var(--c-blk${n}Text)`, fontSize: "0.9rem" }}>{r.title}</div>
              <div style={{ marginTop: "0.25rem", color: "var(--c-ink)", lineHeight: 1.75 }}>{r.body}</div>
              {r.examples && r.examples.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.55rem" }}>
                  {r.examples.map((ex, j) => (
                    <span
                      key={j}
                      style={{
                        background: "var(--c-surface)",
                        border: "1px solid var(--c-line)",
                        borderRadius: "0.45rem",
                        padding: "0.15rem 0.5rem",
                        fontSize: "0.74rem",
                        color: "var(--c-ink)",
                      }}
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );

    const LIBRARY_TOPICS = [
      {
        key: "alphabet",
        label: "字母表",
        row: 1,
        Icon: IconAlphabet,
        content: () => (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem" }}>
            {SPANISH_ALPHABET.map((l) => (
              <div key={l.letter} style={{ background: "var(--c-surface2)", borderRadius: "0.6rem", padding: "0.5rem 0.6rem" }}>
                <div style={{ fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", fontWeight: 700, fontSize: "0.9rem", color: "var(--c-ink)" }}>
                  {l.letter} <span style={{ fontWeight: 400, color: "var(--c-muted)", fontSize: "0.7rem" }}>{l.name}</span>
                </div>
                <div style={{ fontSize: "0.68rem", color: "var(--c-muted)", marginTop: "0.15rem" }}>{l.tip}</div>
              </div>
            ))}
          </div>
        ),
      },
      {
        key: "pronunciation",
        label: "發音規則",
        row: 1,
        Icon: IconSoundwave,
        content: () => <RuleCards rules={PRONUNCIATION_RULES} />,
      },
      {
        // v4.21.0(改動I): 「子音規則」——逐字母(B~R)查閱用的完整參考表，跟
        // 上面「發音規則」是精簡重點版不同，這裡是查表用的，所以每個字母
        // 獨立一張小卡，不需要像 PRONUNCIATION_RULES 那樣配範例單字。
        key: "consonants",
        label: "子音規則",
        row: 1,
        Icon: IconConsonant,
        content: () => (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {CONSONANT_RULES.map((r) => (
              <div key={r.letter} style={{ background: "var(--c-surface2)", borderRadius: "0.6rem", padding: "0.6rem 0.75rem" }}>
                <div
                  style={{
                    fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    color: "var(--c-primaryDeep)",
                    marginBottom: "0.2rem",
                  }}
                >
                  {r.letter}
                </div>
                <div style={{ fontSize: "0.76rem", color: "var(--c-ink2)", lineHeight: 1.7 }}>{r.body}</div>
              </div>
            ))}
          </div>
        ),
      },
      {
        // v4.21.0(改動J): 「母音與雙三母音」——強弱母音組合、三母音、以及
        // Hiato 例外，沿用跟 PRONUNCIATION_RULES 一樣的 title/body/examples
        // 卡片渲染方式(examples 為空陣列時就不顯示「例：」那一行)。
        key: "vowels",
        label: "母音與雙三母音",
        row: 1,
        Icon: IconVowelPair,
        content: () => <RuleCards rules={DIPHTHONG_RULES} />,
      },
      {
        key: "syllables",
        label: "音節劃分",
        row: 1,
        Icon: IconSyllableSplit,
        content: () => <RuleCards rules={SYLLABLE_RULES} />,
      },
      {
        key: "intonation",
        label: "語調與連音",
        row: 1,
        Icon: IconIntonationCurve,
        content: () => <RuleCards rules={INTONATION_RULES} />,
      },
      {
        key: "pronouns",
        label: "人稱代名詞",
        row: 2,
        Icon: IconPeople,
        content: () => (
          <ParadigmTable
            rows={SUBJECT_PRONOUNS.map((p) => ({ key: p.key, label: p.es, zh: p.zh }))}
            cols={[{ key: "zh", value: (r) => r.zh }]}
          />
        ),
      },
      {
        key: "possessive",
        label: "所有格",
        row: 2,
        Icon: IconShield,
        content: () => (
          <React.Fragment>
            <ParadigmTable
              rows={POSSESSIVE_ADJECTIVES.map((p) => ({ key: p.key, label: p.pronoun, note: p.note }))}
              cols={[{ key: "note", value: (r) => r.note }]}
            />
            <div style={{ color: "var(--c-muted)", fontSize: "0.72rem", marginTop: "0.5rem" }}>
              只列基本形式；完整陰陽性/單複數變化(如 nuestro/nuestra/nuestros/nuestras)之後有需要再擴充。
            </div>
          </React.Fragment>
        ),
      },
      {
        key: "reflexive",
        label: "反身代名詞",
        row: 2,
        Icon: IconReflexive,
        content: () => (
          <React.Fragment>
            <ParadigmTable
              rows={REFLEXIVE_PRONOUNS.map((p) => ({ key: p.key, label: p.pronoun, reflexive: p.reflexive }))}
              cols={[{ key: "reflexive", value: (r) => r.reflexive }]}
            />
            <div style={{ color: "var(--c-muted)", fontSize: "0.72rem", marginTop: "0.5rem" }}>
              常見反身動詞範例：llamarse(名叫)→ me llamo, te llamas, se llama...
            </div>
          </React.Fragment>
        ),
      },
      {
        key: "questions",
        label: "疑問詞",
        row: 2,
        Icon: IconInvertedQuestion,
        content: () => (
          <ParadigmTable
            rows={QUESTION_WORDS.map((q, i) => ({ key: i, label: q.es, zh: q.zh }))}
            cols={[{ key: "zh", value: (r) => r.zh }]}
          />
        ),
      },
      // v4.23.0: 第三排「文法規則」。四張卡都用同一個 RuleCards 渲染，資料在
      // grammar_bank.js(GRAMMAR_*),之後新增文法卡只要加資料 + 這裡一行設定。
      { key: "serEstar", label: "ser 與 estar", row: 3, Icon: IconScale, content: () => <RuleCards rules={GRAMMAR_SER_ESTAR} /> },
      { key: "reflexiveVerbs", label: "反身動詞", row: 3, Icon: IconReflexive, content: () => <RuleCards rules={GRAMMAR_REFLEXIVE} /> },
      { key: "participle", label: "動詞變形容詞", row: 3, Icon: IconArrowState, content: () => <RuleCards rules={GRAMMAR_PARTICIPLE} /> },
      { key: "nationality", label: "國籍與語言", row: 3, Icon: IconGlobe, content: () => <RuleCards rules={GRAMMAR_NATIONALITY} /> },
      { key: "articles", label: "冠詞", row: 3, Icon: IconArticle, content: () => <RuleCards rules={GRAMMAR_ARTICLES} /> },
      { key: "adjectives", label: "形容詞", row: 3, Icon: IconAdjective, content: () => <RuleCards rules={GRAMMAR_ADJECTIVES} /> },
      { key: "professions", label: "職業與工作", row: 3, Icon: IconBriefcase, content: () => <RuleCards rules={GRAMMAR_PROFESSIONS} /> },
    ];

    // -----------------------------------------------------------------
    // 有選分類 → 切換成該分類的獨立內容頁（返回鍵回到分類列表，不是回主畫面）
    // -----------------------------------------------------------------
    if (libraryTopic) {
      const topic = LIBRARY_TOPICS.find((t) => t.key === libraryTopic);
      if (topic) {
        return (
          <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "3rem" }}>
            <TopBar title={topic.label} onBack={() => setLibraryTopic(null)} />
            <div style={{ padding: "0 1.25rem" }}>
              <Section>{topic.content()}</Section>
            </div>
          </div>
        );
      }
    }

    // -----------------------------------------------------------------
    // 沒選分類 → 顯示兩排 pill 分類列表（比照主題頁籤大小/樣式）
    // -----------------------------------------------------------------
    const PillRow = ({ rowNum, rowLabel }) => (
      <React.Fragment>
        <div style={{ fontSize: "0.72rem", color: `var(--c-blk${rowNum}Text)`, fontWeight: 700, margin: "0 0 0.5rem" }}>{rowLabel}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.2rem" }}>
          {LIBRARY_TOPICS.filter((t) => t.row === rowNum).map((t) => (
            <button
              key={t.key}
              onClick={() => setLibraryTopic(t.key)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.55rem 0.9rem",
                borderRadius: "9999px",
                background: `var(--c-blk${rowNum}Bg)`,
                border: `1.5px solid var(--c-blk${rowNum})`,
                color: `var(--c-blk${rowNum}Text)`,
                fontWeight: 600,
                fontSize: "0.82rem",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <t.Icon size={16} color={`var(--c-blk${rowNum})`} style={{ stroke: `var(--c-blk${rowNum})` }} />
              {t.label}
            </button>
          ))}
        </div>
      </React.Fragment>
    );

    return (
      <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "3rem" }}>
        <TopBar title="圖書館" onBack={backToMap} />
        <div style={{ padding: "0 1.25rem" }}>
          <PillRow rowNum={1} rowLabel="發音基礎" />
          <PillRow rowNum={2} rowLabel="文法參考" />
          <PillRow rowNum={3} rowLabel="文法規則" />

          {/* v4.30.0: 代名詞變化練習先隱藏(上架前)。練習本身的程式碼還在(screen === "pronounLab"),
              只拿掉這裡的入口按鈕；要開回來，從 v4.29.0 的這個位置把「✍️ 代名詞變化練習」Section 貼回來即可。 */}

        </div>
      </div>
    );
  }


  // ---------------------------------------------------------------------
  // Screen: GAMES 遊戲區 (v4.32.0)
  // 從「圖書館」搬出來的練習小遊戲(ser/estar、冠詞、一致性、反身動詞)。圖書館保留
  // 純參考內容；之後新增的小遊戲都加在這一頁。
  // ---------------------------------------------------------------------
  if (screen === "games") {
    // v4.37.0: 每個遊戲一個色塊(跟圖書館色塊同一套顏色):淡底色 + 左色條 + 同色標題與按鈕。
    const Section = ({ title, tone = 1, icon: Ico, children }) => (
      <div
        style={{
          background: `var(--c-blk${tone}Bg)`,
          boxShadow: `inset var(--c-blkBar) 0 0 var(--c-blk${tone})`,
          border: "1px solid var(--c-blkLine)",
          borderRadius: "0.9rem",
          padding: "1.1rem 1.15rem 1.1rem 1.4rem",
          marginBottom: "0.9rem",
          "--tone": `var(--c-blk${tone})`,
          "--toneOn": `var(--c-blk${tone}On)`,
          "--toneBtn": `var(--c-blk${tone}Btn)`,
        }}
      >
        {title && (
          <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', serif", fontWeight: 600, fontSize: "0.95rem", color: `var(--c-blk${tone}Text)`, marginBottom: "0.5rem" }}>
            {Ico && <Ico size={17} />}
            {title}
          </div>
        )}
        <div style={{ fontSize: "0.8rem", color: "var(--c-ink)", lineHeight: 1.75 }}>{children}</div>
      </div>
    );
    return (
      <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "3rem" }}>
        <TopBar title="遊戲區" onBack={backToMap} />
        <div style={{ padding: "0 1.25rem" }}>
          <Section title="綜合小考" tone={1} icon={BookOpenCheck}>
            ser / estar、冠詞、一致性、反身動詞四類各抽 5 題，共 20 題，答完顯示各類答對率與最需要加強的地方。每題都有解析，答錯的題目最後會再出一次。
            {examDate === todayStr() ? " 今天的 20 點已經拿過，可以繼續練習。" : ` 每天第一次完成拿 ${POINTS_EXAM} 點。`}
            <button
              onClick={startExam}
              style={{
                display: "block",
                marginTop: "0.7rem",
                width: "100%",
                padding: "0.7rem",
                borderRadius: "0.7rem",
                border: "none",
                background: "var(--toneBtn)",
                color: "var(--toneOn)",
                fontWeight: 700,
                fontSize: "0.85rem",
                cursor: "pointer",
              }}
            >
              開始小考
            </button>
          </Section>

          <Section title="ser / estar 練習" tone={2} icon={IconScale}>
            看句子選出正確的動詞變化，12 個選項(ser 6 個 + estar 6 個)一次練到「用哪個動詞」跟「主詞配哪個變位」。一輪 10 題，答錯的題目會在最後再出一次。
            {serEstarDate === todayStr() ? " 今天的 10 點已經拿過，可以繼續練習。" : ` 每天第一次完成拿 ${POINTS_SER_ESTAR} 點。`}
            <button
              onClick={startSerEstar}
              style={{
                display: "block",
                marginTop: "0.7rem",
                width: "100%",
                padding: "0.7rem",
                borderRadius: "0.7rem",
                border: "none",
                background: "var(--toneBtn)",
                color: "var(--toneOn)",
                fontWeight: 700,
                fontSize: "0.85rem",
                cursor: "pointer",
              }}
            >
              開始練習
            </button>
          </Section>

          <Section title="冠詞練習" tone={3} icon={IconArticle}>
            el / la / un / una / lo / al / del 該用哪一個？填空選冠詞，或判斷句子對不對，答完顯示規則解析(規則整理在圖書館的「冠詞」)。一輪 10 題，答錯的題目會在最後再出一次，結束時看各類規則的答對率。
            {articlesDate === todayStr() ? " 今天的 10 點已經拿過，可以繼續練習。" : ` 每天第一次完成拿 ${POINTS_ARTICLES} 點。`}
            <button
              onClick={startArticles}
              style={{
                display: "block",
                marginTop: "0.7rem",
                width: "100%",
                padding: "0.7rem",
                borderRadius: "0.7rem",
                border: "none",
                background: "var(--toneBtn)",
                color: "var(--toneOn)",
                fontWeight: 700,
                fontSize: "0.85rem",
                cursor: "pointer",
              }}
            >
              開始練習
            </button>
          </Section>

          <Section title="一致性練習" tone={4} icon={IconAdjective}>
            形容詞、指示詞(este / ese / aquel)、所有格(mi / nuestro…)要跟名詞的性別和單複數一致；另外練 buen / gran 字尾省略，以及形容詞放前放後意思會變(規則整理在圖書館的「形容詞」)。一輪 10 題，答錯的題目會在最後再出一次，結束時看各類規則的答對率。
            {agreeDate === todayStr() ? " 今天的 10 點已經拿過，可以繼續練習。" : ` 每天第一次完成拿 ${POINTS_AGREE} 點。`}
            <button
              onClick={startAgree}
              style={{
                display: "block",
                marginTop: "0.7rem",
                width: "100%",
                padding: "0.7rem",
                borderRadius: "0.7rem",
                border: "none",
                background: "var(--toneBtn)",
                color: "var(--toneOn)",
                fontWeight: 700,
                fontSize: "0.85rem",
                cursor: "pointer",
              }}
            >
              開始練習
            </button>
          </Section>

          <Section title="反身動詞練習" tone={1} icon={IconReflexive}>
            練習 App 字庫裡全部 43 個反身動詞，四種題型混合出題：選出正確的反身代名詞＋變位(含變根動詞和命令句)、判斷要不要加 se、分辨動作(me siento)還是狀態(estoy sentada)、挑出錯句。一輪 10 題，答錯的題目會在最後再出一次，結束時看各類題型的答對率。
            {reflexDate === todayStr() ? " 今天的 10 點已經拿過，可以繼續練習。" : ` 每天第一次完成拿 ${POINTS_REFLEX} 點。`}
            <button
              onClick={startReflex}
              style={{
                display: "block",
                marginTop: "0.7rem",
                width: "100%",
                padding: "0.7rem",
                borderRadius: "0.7rem",
                border: "none",
                background: "var(--toneBtn)",
                color: "var(--toneOn)",
                fontWeight: 700,
                fontSize: "0.85rem",
                cursor: "pointer",
              }}
            >
              開始練習
            </button>
          </Section>
        </div>
      </div>
    );
  }


  // ---------------------------------------------------------------------
  // Screen: SER / ESTAR 練習 (v4.24.0)
  //
  // 跟代名詞變化練習一樣是獨立模組：不接 SRS、不寫錯題本。唯一會寫入的是
  // 點數 + serEstarDate(每天第一次完成拿點數)。計分只算「第一次就答對」的題數，
  // 答錯的題目會補一次到隊伍最後(retry:true),補答不再重複補、也不計分。
  // ---------------------------------------------------------------------
  if (screen === "serEstar" && seState) {
    const total = seState.queue.filter((q) => !q.retry).length;
    const done = seState.qIndex >= seState.queue.length;

    if (done) {
      const pct = Math.round((seState.firstTry / total) * 100);
      return (
        <div
          style={{
            minHeight: "100vh",
            background: "var(--c-bg)",
            fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
          }}
        >
          <div style={{ background: "var(--c-surface)", borderRadius: "1.2rem", padding: "2.2rem 1.6rem", width: "100%", maxWidth: "22rem", textAlign: "center" }}>
            <div style={{ fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontWeight: 600, fontSize: "1.3rem", color: "var(--c-ink)" }}>
              ser / estar 練習結果
            </div>
            <div style={{ fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", fontWeight: 700, fontSize: "1.6rem", color: "var(--c-primaryDeep)", marginTop: "1rem" }}>
              {seState.firstTry} / {total}
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--c-muted)", marginTop: "0.3rem" }}>第一次就答對 {pct}%</div>
            <div style={{ fontSize: "0.85rem", color: "var(--c-okText)", fontWeight: 700, marginTop: "0.9rem" }}>
              {seState.earned > 0 ? `+${seState.earned} 點` : "今天的點數已經拿過了"}
            </div>
            <button
              onClick={startSerEstar}
              style={{ marginTop: "1.6rem", width: "100%", padding: "0.8rem", borderRadius: "0.75rem", border: "none", background: "var(--c-ink)", color: "var(--c-onInk)", fontWeight: 700, cursor: "pointer" }}
            >
              再練一輪
            </button>
            <button
              onClick={() => {
                setSeState(null);
                setScreen("games");
              }}
              style={{ marginTop: "0.6rem", width: "100%", padding: "0.8rem", borderRadius: "0.75rem", border: "1px solid var(--c-border)", background: "transparent", color: "var(--c-muted)", fontWeight: 600, cursor: "pointer" }}
            >
              回遊戲區
            </button>
          </div>
        </div>
      );
    }

    const q = seState.queue[seState.qIndex];
    const isLast = seState.qIndex + 1 >= seState.queue.length;

    const choose = (form) => {
      if (seState.showFeedback) return;
      const ok = form === q.answer;
      setSeState((prev) => {
        const queue = [...prev.queue];
        if (!ok && !q.retry) queue.push({ ...q, retry: true });
        return {
          ...prev,
          queue,
          selected: form,
          showFeedback: true,
          firstTry: prev.firstTry + (ok && !q.retry ? 1 : 0),
        };
      });
    };
    const next = () => {
      const finishing = seState.qIndex + 1 >= seState.queue.length;
      if (finishing) bumpPlay("serEstar");
      const award = finishing && serEstarDate !== todayStr();
      if (award) {
        setPoints((p) => p + POINTS_SER_ESTAR);
        setSerEstarDate(todayStr());
      }
      setSeState((prev) => ({
        ...prev,
        qIndex: prev.qIndex + 1,
        selected: null,
        showFeedback: false,
        earned: award ? POINTS_SER_ESTAR : prev.earned,
      }));
    };

    const FormButton = ({ form }) => {
      let bg = "var(--c-surface)";
      let border = "var(--c-line)";
      let color = "var(--c-ink)";
      if (seState.showFeedback) {
        if (form === q.answer) {
          bg = OK_FILL;
          border = OK_LINE;
          color = "#FFFFFF";
        } else if (form === seState.selected) {
          bg = "#C0392B";
          border = "#96291D";
          color = "#FFFFFF";
        }
      }
      return (
        <button
          onClick={() => choose(form)}
          style={{
            padding: "0.7rem 0.4rem",
            borderRadius: "0.7rem",
            border: `1.5px solid ${border}`,
            background: bg,
            color,
            fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace",
            fontWeight: 700,
            fontSize: "0.95rem",
            cursor: "pointer",
          }}
        >
          {form}
        </button>
      );
    };
    const Column = ({ label, forms }) => (
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.45rem" }}>
        <div style={{ textAlign: "center", fontSize: "0.72rem", fontWeight: 700, color: "var(--c-primaryText)", letterSpacing: "0.08em" }}>{label}</div>
        {forms.map((f) => (
          <FormButton key={f} form={f} />
        ))}
      </div>
    );

    return (
      <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "6rem" }}>
        <TopBar
          title="ser / estar 練習"
          onBack={() => {
            setSeState(null);
            setScreen("games");
          }}
        />
        <div style={{ padding: "0 1.25rem" }}>
          <div style={{ fontSize: "0.75rem", color: "var(--c-muted2)", marginBottom: "0.6rem" }}>
            {q.retry ? "再試一次" : `第 ${Math.min(seState.qIndex + 1, total)} / ${total} 題`}
          </div>
          <FillSentence q={q} blank={seState.showFeedback ? q.answer : "?"} revealed={seState.showFeedback} />

          <div style={{ display: "flex", gap: "0.6rem" }}>
            <Column label="SER" forms={SER_FORMS} />
            <Column label="ESTAR" forms={ESTAR_FORMS} />
          </div>

          {seState.showFeedback && (
            <React.Fragment>
              <div
                style={{
                  marginTop: "1rem",
                  padding: "0.7rem 0.9rem",
                  borderRadius: "0.7rem",
                  background: seState.selected === q.answer ? "var(--c-okBg)" : "var(--c-primaryLight)",
                  fontSize: "0.82rem",
                  color: "var(--c-ink)",
                  lineHeight: 1.6,
                }}
              >
                <b>{seState.selected === q.answer ? "答對了!" : `正解是 ${q.answer}`}</b>
                {"  "}
                {q.reason}
              </div>
              <button
                onClick={next}
                style={{
                  marginTop: "0.9rem",
                  width: "100%",
                  padding: "0.75rem",
                  borderRadius: "0.7rem",
                  border: "none",
                  background: "var(--c-ink)",
                  color: "var(--c-onInk)",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {isLast ? "查看結果" : "下一題"}
              </button>
            </React.Fragment>
          )}
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------
  // Screen: 規則練習(冠詞練習 v4.25.0;v4.26.0 起一致性練習也共用這個畫面，
  // 題庫與點數設定見上方 RULE_PRACTICES。v4.26.0 新增 type:"mean" = 看句子選中文意思)
  //
  // 跟 ser/estar 練習同一套架構：獨立模組，不接 SRS、不寫錯題本，只寫入點數 +
  // articlesDate。兩種題型：fill(選冠詞填空)、tf(判斷句子對錯，錯句顯示正確寫法)。
  // 計分只算第一次就答對；答錯的題目補一次到最後(retry:true),不計分。
  // results 記錄第一次作答的對錯，結果畫面用來算各類規則的答對率。
  // ---------------------------------------------------------------------
  if (screen === "rulePractice" && artState) {
    const rp = RULE_PRACTICES[artState.kind];
    const total = artState.queue.filter((q) => !q.retry).length;
    const done = artState.qIndex >= artState.queue.length;
    const leave = () => {
      setArtState(null);
      setScreen("games");
    };

    if (done) {
      const pct = Math.round((artState.firstTry / total) * 100);
      const byCat = {};
      artState.results.forEach((r) => {
        byCat[r.cat] = byCat[r.cat] || { n: 0, ok: 0 };
        byCat[r.cat].n += 1;
        if (r.ok) byCat[r.cat].ok += 1;
      });
      return (
        <div
          style={{
            minHeight: "100vh",
            background: "var(--c-bg)",
            fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
          }}
        >
          <div style={{ background: "var(--c-surface)", borderRadius: "1.2rem", padding: "2.2rem 1.6rem", width: "100%", maxWidth: "22rem", textAlign: "center" }}>
            <div style={{ fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontWeight: 600, fontSize: "1.3rem", color: "var(--c-ink)" }}>{rp.title}結果</div>
            <div style={{ fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", fontWeight: 700, fontSize: "1.6rem", color: "var(--c-primaryDeep)", marginTop: "1rem" }}>
              {artState.firstTry} / {total}
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--c-muted)", marginTop: "0.3rem" }}>第一次就答對 {pct}%</div>
            <div style={{ fontSize: "0.85rem", color: "var(--c-okText)", fontWeight: 700, marginTop: "0.9rem" }}>
              {artState.earned > 0 ? `+${artState.earned} 點` : "今天的點數已經拿過了"}
            </div>
            <div style={{ marginTop: "1.2rem", display: "flex", flexDirection: "column", gap: "0.45rem", textAlign: "left" }}>
              {Object.keys(rp.cats)
                .filter((c) => byCat[c])
                .map((c) => (
                  <div key={c} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.75rem", color: "var(--c-ink)" }}>
                    <span style={{ width: "6.2rem", flexShrink: 0 }}>{rp.cats[c]}</span>
                    <span style={{ flex: 1, height: "0.45rem", background: "var(--c-line)", borderRadius: "9999px", overflow: "hidden" }}>
                      <span style={{ display: "block", height: "100%", width: `${(byCat[c].ok / byCat[c].n) * 100}%`, background: byCat[c].ok === byCat[c].n ? "#7D9471" : "var(--c-primary)" }} />
                    </span>
                    <span style={{ width: "2rem", textAlign: "right", fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", color: "var(--c-muted)" }}>
                      {byCat[c].ok}/{byCat[c].n}
                    </span>
                  </div>
                ))}
            </div>
            {artState.kind === "exam" && (() => {
              const weak = Object.keys(rp.cats).filter((c) => byCat[c] && byCat[c].ok < byCat[c].n).sort((a, b) => byCat[a].ok / byCat[a].n - byCat[b].ok / byCat[b].n)[0];
              return (
                <div style={{ marginTop: "0.9rem", fontSize: "0.78rem", color: "var(--c-ink2)", textAlign: "left", background: "var(--c-soft2)", borderRadius: "0.6rem", padding: "0.6rem 0.75rem" }}>
                  {weak ? `這次最需要加強:${rp.cats[weak]}(${byCat[weak].ok}/${byCat[weak].n})。回遊戲區做對應的練習，或到圖書館看規則卡。` : "四類全部答對，太棒了!"}
                </div>
              );
            })()}
            <button
              onClick={() => startRulePractice(artState.kind)}
              style={{ marginTop: "1.6rem", width: "100%", padding: "0.8rem", borderRadius: "0.75rem", border: "none", background: "var(--c-ink)", color: "var(--c-onInk)", fontWeight: 700, cursor: "pointer" }}
            >
              再練一輪
            </button>
            <button
              onClick={leave}
              style={{ marginTop: "0.6rem", width: "100%", padding: "0.8rem", borderRadius: "0.75rem", border: "1px solid var(--c-border)", background: "transparent", color: "var(--c-muted)", fontWeight: 600, cursor: "pointer" }}
            >
              回遊戲區
            </button>
          </div>
        </div>
      );
    }

    const q = artState.queue[artState.qIndex];
    const isLast = artState.qIndex + 1 >= artState.queue.length;
    const correctChoice = q.type === "tf" ? (q.ok ? "正確" : "有錯") : q.answer;
    const gotIt = artState.selected === correctChoice;

    const choose = (choice) => {
      if (artState.showFeedback) return;
      const ok = choice === correctChoice;
      setArtState((prev) => {
        const queue = [...prev.queue];
        if (!ok && !q.retry) queue.push({ ...q, retry: true });
        return {
          ...prev,
          queue,
          selected: choice,
          showFeedback: true,
          firstTry: prev.firstTry + (ok && !q.retry ? 1 : 0),
          results: q.retry ? prev.results : [...prev.results, { cat: q.cat, ok }],
        };
      });
    };
    const next = () => {
      const finishing = artState.qIndex + 1 >= artState.queue.length;
      if (finishing) bumpPlay(artState.kind);
      const award = finishing && rp.doneDate !== todayStr();
      if (award) {
        setPoints((p) => p + rp.points);
        rp.setDoneDate(todayStr());
      }
      setArtState((prev) => ({
        ...prev,
        qIndex: prev.qIndex + 1,
        selected: null,
        showFeedback: false,
        earned: award ? rp.points : prev.earned,
      }));
    };

    // v4.26.0: 選項排幾欄——選意思題一律單欄；選項字太長(例如 trabajadores、
    // problema económico)時改少欄，避免字被切掉。
    const longest = Math.max(...q.choices.map((c) => c.length));
    const choiceCols = q.type === "mean" || longest > 14 ? 1 : q.choices.length === 3 ? (longest > 9 ? 1 : 3) : 2;
    const blankText = artState.showFeedback ? (q.answer === ARTICLE_NONE ? "∅" : q.answer) : "?";

    return (
      <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "6rem" }}>
        <TopBar title={rp.title} onBack={leave} />
        <div style={{ padding: "0 1.25rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--c-muted2)" }}>{q.retry ? "再試一次" : `第 ${Math.min(artState.qIndex + 1, total)} / ${total} 題`}</span>
            <span style={{ fontSize: "0.68rem", fontWeight: 700, color: "var(--c-primaryText)", background: "var(--c-primaryLight)", borderRadius: "9999px", padding: "0.15rem 0.6rem" }}>
              {rp.cats[q.cat]}
            </span>
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--c-muted)", marginBottom: "0.3rem" }}>
            {q.type === "fill" ? "選出空格裡正確的答案" : q.type === "mean" ? "這句話是什麼意思?" : "這句話對嗎?"}
          </div>
          {q.type === "fill" ? (
            <FillSentence q={q} blank={blankText} revealed={artState.showFeedback} />
          ) : (
            <React.Fragment>
              <div style={SENTENCE_STYLE}>{q.sentence}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--c-muted)", margin: "0.35rem 0 1.1rem" }}>{q.type === "mean" ? "\u00a0" : q.zh}</div>
            </React.Fragment>
          )}

          <div style={{ display: "grid", gridTemplateColumns: `repeat(${choiceCols}, minmax(0, 1fr))`, gap: "0.5rem" }}>
            {q.choices.map((c) => {
              let bg = "var(--c-surface)";
              let border = "var(--c-line)";
              let color = "var(--c-ink)";
              if (artState.showFeedback) {
                if (c === correctChoice) {
                  bg = OK_FILL;
                  border = OK_LINE;
                  color = "#FFFFFF";
                } else if (c === artState.selected) {
                  bg = "#C0392B";
                  border = "#96291D";
                  color = "#FFFFFF";
                }
              }
              return (
                <button
                  key={c}
                  onClick={() => choose(c)}
                  style={{
                    padding: "0.8rem 0.4rem",
                    borderRadius: "0.7rem",
                    border: `1.5px solid ${border}`,
                    background: bg,
                    color,
                    fontFamily: q.type === "fill" && c !== ARTICLE_NONE ? "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace" : "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                  }}
                >
                  {q.type === "tf" ? (c === "正確" ? "✓ 正確" : "✗ 有錯") : c}
                </button>
              );
            })}
          </div>

          {artState.showFeedback && (
            <React.Fragment>
              <div
                style={{
                  marginTop: "1rem",
                  padding: "0.7rem 0.9rem",
                  borderRadius: "0.7rem",
                  background: gotIt ? "var(--c-okBg)" : "var(--c-primaryLight)",
                  fontSize: "0.82rem",
                  color: "var(--c-ink)",
                  lineHeight: 1.6,
                }}
              >
                <b>{gotIt ? "答對了!" : q.type !== "tf" ? `正解是 ${q.answer}` : q.ok ? "這句是正確的" : "這句有錯"}</b>
                {"  "}
                {q.reason}
                {q.type === "tf" && !q.ok && (
                  <div style={{ marginTop: "0.35rem" }}>
                    正確寫法：<b style={{ color: "var(--c-okText)" }}>{q.fix}</b>
                  </div>
                )}
              </div>
              <button
                onClick={next}
                style={{
                  marginTop: "0.9rem",
                  width: "100%",
                  padding: "0.75rem",
                  borderRadius: "0.7rem",
                  border: "none",
                  background: "var(--c-ink)",
                  color: "var(--c-onInk)",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {isLast ? "查看結果" : "下一題"}
              </button>
            </React.Fragment>
          )}
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------
  // Screen: PRONOUN LAB (v4.20.0 改動H2:三層代名詞變化練習模組)
  //
  // 刻意完全獨立於 quizState/activeStage/SRS/points 之外——見上面 labStep 等
  // state 宣告處的說明。壞了只會壞這個畫面，不影響主要單字測驗引擎；也不
  // 寫入 localStorage(練習結果不需要跨裝置/跨次保存)。
  // ---------------------------------------------------------------------
  if (screen === "pronounLab") {
    const backToLabPick = () => {
      setLabStep("pick");
      setLabVerb(null);
      setLabT1(null);
    };

    const startTier1 = (verb) => {
      const questions = SUBJECT_PRONOUNS.map((p) => {
        const correct = verb.forms[p.key];
        const pool = shuffle(
          Array.from(
            new Set(
              CONJUGATION_VERBS.filter((v) => v.es !== verb.es).map((v) => v.forms[p.key])
            )
          ).filter((f) => f !== correct)
        );
        const options = shuffle([correct, ...pool.slice(0, 3)]);
        return { pronounKey: p.key, pronoun: p.es, correct, options };
      });
      setLabVerb(verb);
      setLabT1({ questions, qIndex: 0, correct: 0, selectedIndex: null, showFeedback: false });
      setLabStep("tier1");
    };
    const startTier2 = (verb) => {
      setLabVerb(verb);
      setLabTableAnswers({});
      setLabTableChecked(false);
      setLabStep("tier2");
    };
    const startTier3 = (verb) => {
      setLabVerb(verb);
      setLabTableAnswers({});
      setLabTableChecked(false);
      setLabQwAnswers({});
      setLabQwChecked(false);
      setLabStep("tier3");
    };
    const pickVerb = (verb) => {
      if (labTier === 1) startTier1(verb);
      else if (labTier === 2) startTier2(verb);
      else startTier3(verb);
    };

    // -----------------------------------------------------------------
    // labStep: pick — choose tier + verb
    // -----------------------------------------------------------------
    if (labStep === "pick") {
      return (
        <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "3rem" }}>
          <TopBar title="代名詞變化練習" onBack={() => setScreen("games")} />
          <div style={{ padding: "0 1.25rem" }}>
            <p style={{ fontSize: "0.8rem", color: "var(--c-muted)", marginBottom: "0.8rem" }}>
              先選一層，再選一個動詞開始練習。
            </p>
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.1rem" }}>
              {[
                { n: 1, label: "① 動詞變化" },
                { n: 2, label: "② +所有格" },
                { n: 3, label: "③ +疑問詞/受語" },
              ].map((t) => {
                const active = labTier === t.n;
                return (
                  <button
                    key={t.n}
                    onClick={() => setLabTier(t.n)}
                    style={{
                      flex: 1,
                      padding: "0.55rem 0.3rem",
                      borderRadius: "0.7rem",
                      border: active ? "none" : "1px solid var(--c-line)",
                      background: active ? "var(--c-primary)" : "transparent",
                      color: active ? "var(--c-onFill)" : "var(--c-muted2)",
                      fontWeight: 600,
                      fontSize: "0.72rem",
                      cursor: "pointer",
                    }}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.6rem" }}>
              {CONJUGATION_VERBS.map((v) => (
                <button
                  key={v.es}
                  onClick={() => pickVerb(v)}
                  style={{
                    textAlign: "left",
                    padding: "0.7rem 0.8rem",
                    borderRadius: "0.7rem",
                    border: "1px solid var(--c-line)",
                    background: "var(--c-surface)",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", fontWeight: 700, fontSize: "0.9rem", color: "var(--c-ink)" }}>
                    {v.es}
                  </div>
                  <div style={{ fontSize: "0.68rem", color: "var(--c-muted)", marginTop: "0.1rem" }}>
                    {v.zh} · {v.type}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // -----------------------------------------------------------------
    // labStep: tier1 — pick-prototype quiz (6 questions, one per pronoun)
    // -----------------------------------------------------------------
    if (labStep === "tier1" && labT1 && labVerb) {
      const q = labT1.questions[labT1.qIndex];
      const isLast = labT1.qIndex + 1 >= labT1.questions.length;
      const choose = (opt) => {
        if (labT1.showFeedback) return;
        const isCorrect = opt === q.correct;
        setLabT1((prev) => ({
          ...prev,
          selectedIndex: opt,
          showFeedback: true,
          correct: prev.correct + (isCorrect ? 1 : 0),
        }));
      };
      const next = () => {
        if (isLast) {
          setLabStep("tier1result");
          return;
        }
        setLabT1((prev) => ({ ...prev, qIndex: prev.qIndex + 1, selectedIndex: null, showFeedback: false }));
      };
      return (
        <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "6rem" }}>
          <TopBar title={`${labVerb.es} · 變化練習`} onBack={backToLabPick} />
          <div style={{ padding: "0 1.25rem" }}>
            <div style={{ fontSize: "0.75rem", color: "var(--c-muted2)", marginBottom: "0.6rem" }}>
              第 {labT1.qIndex + 1} / {labT1.questions.length} 題
            </div>
            <div
              style={{
                fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
                fontWeight: 600,
                fontSize: "1.3rem",
                color: "var(--c-ink)",
                marginBottom: "1.1rem",
              }}
            >
              {q.pronoun}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              {q.options.map((opt, i) => (
                <OptionButton
                  key={i}
                  onClick={() => choose(opt)}
                  showState={labT1.showFeedback}
                  isCorrect={opt === q.correct}
                  isSelected={opt === labT1.selectedIndex}
                >
                  {opt}
                </OptionButton>
              ))}
            </div>
            {labT1.showFeedback && (
              <button
                onClick={next}
                style={{
                  marginTop: "1.2rem",
                  width: "100%",
                  padding: "0.75rem",
                  borderRadius: "0.7rem",
                  border: "none",
                  background: "var(--c-ink)",
                  color: "var(--c-onInk)",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {isLast ? "查看結果" : "下一題"}
              </button>
            )}
          </div>
        </div>
      );
    }

    // -----------------------------------------------------------------
    // labStep: tier1result
    // -----------------------------------------------------------------
    if (labStep === "tier1result" && labT1 && labVerb) {
      return (
        <div
          style={{
            minHeight: "100vh",
            background: "var(--c-bg)",
            fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
          }}
        >
          <div style={{ background: "var(--c-surface)", borderRadius: "1.2rem", padding: "2.2rem 1.6rem", width: "100%", maxWidth: "22rem", textAlign: "center" }}>
            <div style={{ fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontWeight: 600, fontSize: "1.3rem", color: "var(--c-ink)" }}>
              {labVerb.es} 練習結果
            </div>
            <div style={{ fontFamily: "'IBM Plex Mono', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', monospace", fontWeight: 700, fontSize: "1.6rem", color: "var(--c-primaryDeep)", marginTop: "1rem" }}>
              {labT1.correct} / {labT1.questions.length}
            </div>
            <button
              onClick={() => startTier1(labVerb)}
              style={{ marginTop: "1.6rem", width: "100%", padding: "0.8rem", borderRadius: "0.75rem", border: "none", background: "var(--c-ink)", color: "var(--c-onInk)", fontWeight: 700, cursor: "pointer" }}
            >
              重新測驗
            </button>
            <button
              onClick={backToLabPick}
              style={{ marginTop: "0.6rem", width: "100%", padding: "0.8rem", borderRadius: "0.75rem", border: "1px solid var(--c-border)", background: "transparent", color: "var(--c-muted)", fontWeight: 600, cursor: "pointer" }}
            >
              換一個動詞 / 換一層
            </button>
          </div>
        </div>
      );
    }

    // -----------------------------------------------------------------
    // labStep: tier2 / tier3 — fill-in-the-blank tables
    // -----------------------------------------------------------------
    if ((labStep === "tier2" || labStep === "tier3") && labVerb) {
      const cellKey = (rowKey, col) => `${rowKey}:${col}`;
      const setCell = (rowKey, col, value) =>
        setLabTableAnswers((prev) => ({ ...prev, [cellKey(rowKey, col)]: value }));
      const cellValue = (rowKey, col) => labTableAnswers[cellKey(rowKey, col)] || "";
      const cellOk = (rowKey, col, target) => checkSpellingAnswer(cellValue(rowKey, col), target);

      const columns = [
        { key: "verb", label: "動詞變化", target: (rowKey) => labVerb.forms[rowKey] },
        { key: "poss", label: "所有格", target: (rowKey) => POSSESSIVE_ADJECTIVES.find((p) => p.key === rowKey).base },
      ];
      if (labStep === "tier3") {
        columns.push({ key: "io", label: "間接受語", target: (rowKey) => INDIRECT_OBJECT_PRONOUNS.find((p) => p.key === rowKey).io });
      }

      const tableTotal = SUBJECT_PRONOUNS.length * columns.length;
      const tableCorrectCount = labTableChecked
        ? SUBJECT_PRONOUNS.reduce(
            (sum, p) => sum + columns.reduce((s2, c) => s2 + (cellOk(p.key, c.key, c.target(p.key)) ? 1 : 0), 0),
            0
          )
        : 0;

      const qwTotal = QUESTION_WORD_PRACTICE.length;
      const qwCorrectCount = labQwChecked
        ? QUESTION_WORD_PRACTICE.reduce((sum, item, i) => sum + (checkSpellingAnswer(labQwAnswers[i] || "", item.answer) ? 1 : 0), 0)
        : 0;

      return (
        <div style={{ minHeight: "100vh", background: "var(--c-bg)", fontFamily: "'Inter', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", paddingBottom: "6rem" }}>
          <TopBar
            title={`${labVerb.es} · ${labStep === "tier2" ? "所有格填空" : "所有格+疑問詞+間接受語"}`}
            onBack={backToLabPick}
          />
          <div style={{ padding: "0 1.25rem" }}>
            <div style={{ overflowX: "auto" }}>
              <div style={{ minWidth: labStep === "tier3" ? "26rem" : "20rem" }}>
                <div style={{ display: "flex", gap: "0.4rem", padding: "0 0.7rem 0.4rem", fontSize: "0.68rem", color: "var(--c-muted)", fontWeight: 600 }}>
                  <div style={{ flex: "1.4" }}>人稱</div>
                  {columns.map((c) => (
                    <div key={c.key} style={{ flex: 1, textAlign: "center" }}>
                      {c.label}
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  {SUBJECT_PRONOUNS.map((p) => (
                    <div
                      key={p.key}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.4rem",
                        background: "var(--c-surface)",
                        borderRadius: "0.6rem",
                        padding: "0.4rem 0.7rem",
                      }}
                    >
                      <div style={{ flex: "1.4", fontSize: "0.73rem", color: "var(--c-ink)" }}>{p.es}</div>
                      {columns.map((c) => {
                        const target = c.target(p.key);
                        const ok = labTableChecked && cellOk(p.key, c.key, target);
                        const bad = labTableChecked && !cellOk(p.key, c.key, target);
                        return (
                          <div key={c.key} style={{ flex: 1 }}>
                            <input
                              value={cellValue(p.key, c.key)}
                              disabled={labTableChecked}
                              onChange={(e) => setCell(p.key, c.key, e.target.value)}
                              placeholder="?"
                              style={{
                                width: "100%",
                                boxSizing: "border-box",
                                padding: "0.35rem 0.4rem",
                                borderRadius: "0.4rem",
                                border: `1.5px solid ${ok ? "#5FA777" : bad ? "#C0392B" : "var(--c-line)"}`,
                                background: ok ? "var(--c-okBg)" : bad ? "var(--c-errBg)" : "var(--c-bg)",
                                color: "var(--c-ink)",
                                fontSize: "0.75rem",
                                textAlign: "center",
                              }}
                            />
                            {bad && (
                              <div style={{ fontSize: "0.62rem", color: "var(--c-errText)", textAlign: "center", marginTop: "0.1rem" }}>
                                {target}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {labTableChecked ? (
              <div style={{ marginTop: "0.9rem", fontWeight: 700, color: "var(--c-primaryDeep)", fontSize: "0.85rem" }}>
                填空表格：{tableCorrectCount} / {tableTotal} 格正確
              </div>
            ) : (
              <button
                onClick={() => setLabTableChecked(true)}
                style={{ marginTop: "1rem", width: "100%", padding: "0.7rem", borderRadius: "0.7rem", border: "none", background: "var(--c-primary)", color: "var(--c-onFill)", fontWeight: 700, fontSize: "0.85rem", cursor: "pointer" }}
              >
                檢查答案
              </button>
            )}

            {labStep === "tier3" && (
              <div style={{ marginTop: "1.4rem" }}>
                <div style={{ fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontWeight: 600, fontSize: "0.95rem", color: "var(--c-ink)", marginBottom: "0.6rem" }}>
                  ❓ 疑問詞練習
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {QUESTION_WORD_PRACTICE.map((item, i) => {
                    const ok = labQwChecked && checkSpellingAnswer(labQwAnswers[i] || "", item.answer);
                    const bad = labQwChecked && !ok;
                    return (
                      <div key={i} style={{ background: "var(--c-surface)", borderRadius: "0.6rem", padding: "0.5rem 0.7rem" }}>
                        <div style={{ fontSize: "0.75rem", color: "var(--c-ink)", marginBottom: "0.3rem" }}>{item.zh}</div>
                        <input
                          value={labQwAnswers[i] || ""}
                          disabled={labQwChecked}
                          onChange={(e) => setLabQwAnswers((prev) => ({ ...prev, [i]: e.target.value }))}
                          placeholder="輸入疑問詞"
                          style={{
                            width: "100%",
                            boxSizing: "border-box",
                            padding: "0.4rem 0.5rem",
                            borderRadius: "0.4rem",
                            border: `1.5px solid ${ok ? "#5FA777" : bad ? "#C0392B" : "var(--c-line)"}`,
                            background: ok ? "var(--c-okBg)" : bad ? "var(--c-errBg)" : "var(--c-bg)",
                                color: "var(--c-ink)",
                            fontSize: "0.78rem",
                          }}
                        />
                        {bad && <div style={{ fontSize: "0.65rem", color: "var(--c-errText)", marginTop: "0.2rem" }}>正確答案：{item.answer}</div>}
                      </div>
                    );
                  })}
                </div>
                {labQwChecked ? (
                  <div style={{ marginTop: "0.7rem", fontWeight: 700, color: "var(--c-primaryDeep)", fontSize: "0.85rem" }}>
                    疑問詞：{qwCorrectCount} / {qwTotal} 題正確
                  </div>
                ) : (
                  <button
                    onClick={() => setLabQwChecked(true)}
                    style={{ marginTop: "0.8rem", width: "100%", padding: "0.7rem", borderRadius: "0.7rem", border: "none", background: "var(--c-primary)", color: "var(--c-onFill)", fontWeight: 700, fontSize: "0.85rem", cursor: "pointer" }}
                  >
                    檢查疑問詞答案
                  </button>
                )}
              </div>
            )}

            <button
              onClick={() => (labStep === "tier2" ? startTier2(labVerb) : startTier3(labVerb))}
              style={{ marginTop: "1.2rem", width: "100%", padding: "0.75rem", borderRadius: "0.7rem", border: "1px solid var(--c-border)", background: "transparent", color: "var(--c-muted)", fontWeight: 600, cursor: "pointer" }}
            >
              清空重填
            </button>
            <button
              onClick={backToLabPick}
              style={{ marginTop: "0.6rem", width: "100%", padding: "0.75rem", borderRadius: "0.7rem", border: "1px solid var(--c-border)", background: "transparent", color: "var(--c-muted)", fontWeight: 600, cursor: "pointer" }}
            >
              換一個動詞 / 換一層
            </button>
          </div>
        </div>
      );
    }

    return null;
  }

  return null;
}

// v4.45.0: 填空題的句子——每個西文字下面對應中文，最下面再放整句翻譯。
// gloss(grammar_bank.js)用空格分隔，依序對應西文的每個字；「早上*3」表示這個中文對應連續 3 個西文字
// (por la mañana 這類固定片語，拆開翻反而會誤導)；___ 是空格，下面不放中文。
const SENTENCE_STYLE = {
  fontFamily: "'Fraunces', 'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif",
  fontWeight: 600,
  fontSize: "1.2rem",
  color: "var(--c-ink)",
  lineHeight: 1.5,
};
function glossColumns(sentence, gloss) {
  const words = sentence.split(" ");
  const cols = [];
  let i = 0;
  (gloss || "").split(" ").filter(Boolean).forEach((g) => {
    const [, zh, n] = g.match(/^(.*?)(?:\*(\d+))?$/);
    const len = n ? Number(n) : 1;
    cols.push({ es: words.slice(i, i + len).join(" "), zh: zh === "___" ? "" : zh });
    i += len;
  });
  // 對不齊(例如新舊版檔案混用)就不顯示逐字中文，避免中文錯位
  return i === words.length ? cols : words.map((es) => ({ es, zh: "" }));
}
function FillSentence({ q, blank, revealed }) {
  const cols = glossColumns(q.sentence, q.gloss);
  return (
    <div style={{ marginBottom: "1.1rem" }}>
      <div style={{ ...SENTENCE_STYLE, display: "flex", flexWrap: "wrap", alignItems: "flex-start", columnGap: "0.5rem", rowGap: "0.45rem" }}>
        {cols.map((c, i) => {
          const [before, after] = c.es.split("___");
          return (
            <span key={i} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", maxWidth: "100%" }}>
              <span>
                {before}
                {after !== undefined && (
                  <span
                    style={{
                      display: "inline-block",
                      minWidth: "3.5rem",
                      borderBottom: "2px solid var(--c-primary)",
                      textAlign: "center",
                      color: revealed ? "var(--c-okText)" : "var(--c-primaryText)",
                    }}
                  >
                    {blank}
                  </span>
                )}
                {after}
              </span>
              {c.zh && (
                <span style={{ fontFamily: "'PingFang TC', 'Heiti TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', 'Noto Sans TC', 'Source Han Sans TC', sans-serif", fontWeight: 400, fontSize: "0.78rem", lineHeight: 1.35, color: "var(--c-ink2)", whiteSpace: "nowrap" }}>{c.zh}</span>
              )}
            </span>
          );
        })}
      </div>
      <div style={{ marginTop: "0.6rem", paddingTop: "0.5rem", borderTop: "1px solid var(--c-line)", fontSize: "0.85rem", color: "var(--c-ink2)", lineHeight: 1.5 }}>整句：{q.zh}</div>
    </div>
  );
}

function OptionButton({ children, onClick, showState, isCorrect, isSelected }) {
  let bg = "var(--c-surface)";
  let border = "var(--c-line)";
  let color = "var(--c-ink)";
  if (showState) {
    if (isCorrect) {
      bg = OK_FILL;
      border = OK_LINE;
      color = "#FFFFFF";
    } else if (isSelected) {
      bg = "#C0392B";
      border = "#96291D";
      color = "#FFFFFF";
    }
  }
  return (
    <button
      onClick={onClick}
      style={{
        textAlign: "left",
        padding: "0.85rem 1rem",
        borderRadius: "0.75rem",
        border: `1.5px solid ${border}`,
        background: bg,
        color,
        fontSize: "0.95rem",
        fontWeight: 500,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

const rootEl = document.getElementById("root");
ReactDOM.createRoot(rootEl).render(React.createElement(SpanishVocab));

