@echo off
chcp 65001 >nul
title Reapply EDWARD_CODEX ANT 05 Theme
set "SCRIPT=%USERPROFILE%\.codex\heige-codex-skin-studio\scripts\windows\apply-ant-05.bat"
if not exist "%SCRIPT%" (
  echo The theme is not installed. Running the full installer...
  call "%~dp0install-ant-theme.cmd"
  exit /b %errorlevel%
)
call "%SCRIPT%"
