@echo off
chcp 65001 >nul
title Pause EDWARD_CODEX Live Theme
set "HEIGE_CODEX_SKIN_PORT=9223"
set "SCRIPT=%USERPROFILE%\.codex\heige-codex-skin-studio\scripts\windows\pause.ps1"
if not exist "%SCRIPT%" (
  echo The theme is not installed.
  pause
  exit /b 1
)
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT%"
if errorlevel 1 pause
