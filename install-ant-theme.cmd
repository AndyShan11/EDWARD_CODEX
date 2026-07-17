@echo off
chcp 65001 >nul
title Install EDWARD_CODEX ANT 05 Theme
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0install-ant-theme.ps1"
if errorlevel 1 (
  echo.
  echo Installation failed. Please copy the complete error and open a GitHub Issue.
  pause
)
