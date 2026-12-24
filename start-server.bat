@echo off
cd /d "%~dp0"
if not defined PORT set PORT=8787
echo Ake.JJ.Hats preview: http://127.0.0.1:%PORT%
start "" "http://127.0.0.1:%PORT%/"
node serve.mjs
pause
