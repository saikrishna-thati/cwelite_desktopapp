@echo off
REM ClawDeck Elite Windows Build Script
REM This script builds the Windows executable installer

echo ==========================================
echo ClawDeck Elite - Windows Build Script
echo ==========================================
echo.

REM Check prerequisites
echo Checking prerequisites...

where npm >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm is not installed. Please install Node.js.
    exit /b 1
)

where cargo >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Rust/Cargo is not installed. Please install Rust.
    exit /b 1
)

echo Prerequisites OK!
echo.

REM Install dependencies
echo Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install npm dependencies
    exit /b 1
)
echo Dependencies installed successfully!
echo.

REM Install Tauri CLI
echo Installing Tauri CLI...
call npm install -g @tauri-apps/cli@latest
if %errorlevel% neq 0 (
    echo WARNING: Failed to install Tauri CLI globally, trying local install...
    call npm install --save-dev @tauri-apps/cli
)
echo Tauri CLI installed!
echo.

REM Build frontend
echo Building frontend...
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Frontend build failed
    exit /b 1
)
echo Frontend built successfully!
echo.

REM Build Tauri application
echo Building Windows executable...
call npx tauri build
if %errorlevel% neq 0 (
    echo ERROR: Tauri build failed
    exit /b 1
)
echo.

echo ==========================================
echo Build Complete!
echo ==========================================
echo.
echo Output files:
echo   - src-tauri/target/release/ClawDeck Elite.exe (Portable)
echo   - src-tauri/target/release/bundle/msi/*.msi (Installer)
echo   - src-tauri/target/release/bundle/nsis/*.exe (Setup)
echo.
echo To install:
echo   1. Run the MSI installer for system-wide installation
echo   2. Or use the portable EXE for standalone use
echo.
pause
