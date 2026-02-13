# ClawDeck Elite Windows Build Script (PowerShell)
# This script builds the Windows executable installer

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "ClawDeck Elite - Windows Build Script" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Check prerequisites
Write-Host "Checking prerequisites..." -ForegroundColor Yellow

# Check npm
if (!(Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: npm is not installed. Please install Node.js." -ForegroundColor Red
    exit 1
}

# Check cargo (Rust)
if (!(Get-Command cargo -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: Rust/Cargo is not installed. Please install Rust." -ForegroundColor Red
    exit 1
}

Write-Host "Prerequisites OK!" -ForegroundColor Green
Write-Host ""

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to install npm dependencies" -ForegroundColor Red
    exit 1
}
Write-Host "Dependencies installed successfully!" -ForegroundColor Green
Write-Host ""

# Install Tauri CLI
Write-Host "Installing Tauri CLI..." -ForegroundColor Yellow
npm install -g @tauri-apps/cli@latest
if ($LASTEXITCODE -ne 0) {
    Write-Host "WARNING: Failed to install Tauri CLI globally, trying local install..." -ForegroundColor Yellow
    npm install --save-dev @tauri-apps/cli
}
Write-Host "Tauri CLI installed!" -ForegroundColor Green
Write-Host ""

# Build frontend
Write-Host "Building frontend..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Frontend build failed" -ForegroundColor Red
    exit 1
}
Write-Host "Frontend built successfully!" -ForegroundColor Green
Write-Host ""

# Build Tauri application
Write-Host "Building Windows executable..." -ForegroundColor Yellow
npx tauri build
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Tauri build failed" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "==========================================" -ForegroundColor Green
Write-Host "Build Complete!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Output files:" -ForegroundColor Cyan
Write-Host "  - src-tauri/target/release/ClawDeck Elite.exe (Portable)" -ForegroundColor White
Write-Host "  - src-tauri/target/release/bundle/msi/*.msi (Installer)" -ForegroundColor White
Write-Host "  - src-tauri/target/release/bundle/nsis/*.exe (Setup)" -ForegroundColor White
Write-Host ""
Write-Host "To install:" -ForegroundColor Cyan
Write-Host "  1. Run the MSI installer for system-wide installation" -ForegroundColor White
Write-Host "  2. Or use the portable EXE for standalone use" -ForegroundColor White
Write-Host ""

Read-Host "Press Enter to exit"
