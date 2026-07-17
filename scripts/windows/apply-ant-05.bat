@echo off
setlocal
set "HEIGE_CODEX_SKIN_PORT=9223"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0apply.ps1" -Theme "anthony-edwards-ant-05"
if errorlevel 1 pause
