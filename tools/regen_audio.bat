@echo off
chcp 65001 >nul
cd /d "%~dp0.."
echo ==========================================
echo  西文單字 App - 重新產生發音音檔
echo ==========================================
echo.
where python >nul 2>nul
if errorlevel 1 (
  echo 找不到 Python。請先到 https://www.python.org/downloads/ 安裝,
  echo 安裝畫面記得勾選 "Add python.exe to PATH",裝完再雙擊這個檔案。
  pause
  exit /b
)
python -m pip install --quiet --upgrade edge-tts
echo.
echo 1 = 先產生試聽檔(比較三種聲音,約 30 秒)
echo 2 = 女聲 西班牙 Elvira,重新產生全部音檔(約 30-60 分鐘)
echo 3 = 男聲 西班牙 Alvaro,重新產生全部音檔
echo 4 = 女聲 墨西哥 Dalia,重新產生全部音檔
echo.
set /p choice=請輸入 1-4 後按 Enter:
if "%choice%"=="1" python tools\regen_audio.py --sample
if "%choice%"=="2" python tools\regen_audio.py --voice es-ES-ElviraNeural
if "%choice%"=="3" python tools\regen_audio.py --voice es-ES-AlvaroNeural
if "%choice%"=="4" python tools\regen_audio.py --voice es-MX-DaliaNeural
echo.
pause
