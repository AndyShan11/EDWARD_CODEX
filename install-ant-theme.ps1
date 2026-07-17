[CmdletBinding()]
param([int]$Port = 9223)

$ErrorActionPreference = "Stop"
$ThemeId = "anthony-edwards-ant-05"
$StudioInstaller = Join-Path $PSScriptRoot "scripts\windows\install.ps1"

if (-not (Test-Path $StudioInstaller)) {
    throw "The repository is incomplete: scripts\windows\install.ps1 was not found."
}

Write-Host "[1/3] Installing EDWARD_CODEX into the local Codex theme directory..." -ForegroundColor Cyan
$oldSkip = $env:HEIGE_SKIP_APPLY
try {
    $env:HEIGE_SKIP_APPLY = "1"
    & $StudioInstaller
} finally {
    $env:HEIGE_SKIP_APPLY = $oldSkip
}

$InstalledRoot = Join-Path $env:USERPROFILE ".codex\heige-codex-skin-studio"
$ApplyScript = Join-Path $InstalledRoot "scripts\windows\apply.ps1"
$ApplyBat = Join-Path $InstalledRoot "scripts\windows\apply-ant-05.bat"
if (-not (Test-Path $ApplyScript)) {
    throw "Installation failed: $ApplyScript does not exist."
}

Write-Host "[2/3] Creating the desktop launcher..." -ForegroundColor Cyan
$desktop = [Environment]::GetFolderPath("Desktop")
$shortcutPath = Join-Path $desktop "Codex Ant Theme.lnk"
$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut($shortcutPath)
$shortcut.TargetPath = "$env:SystemRoot\System32\cmd.exe"
$shortcut.Arguments = '/c ""' + $ApplyBat + '""'
$shortcut.WorkingDirectory = Split-Path $ApplyBat -Parent
$shortcut.Description = "Launch Codex with the Anthony Edwards ANT 05 theme"
$shortcut.Save()

Write-Host "[3/3] Starting Codex and applying ANT 05..." -ForegroundColor Cyan
$oldPort = $env:HEIGE_CODEX_SKIN_PORT
try {
    $env:HEIGE_CODEX_SKIN_PORT = [string]$Port
    & $ApplyScript -Theme $ThemeId
} finally {
    $env:HEIGE_CODEX_SKIN_PORT = $oldPort
}

Write-Host ""
Write-Host "EDWARD_CODEX is ready." -ForegroundColor Green
Write-Host "Desktop launcher: $shortcutPath"
Write-Host "After a Codex update, run install-ant-theme.cmd again."
