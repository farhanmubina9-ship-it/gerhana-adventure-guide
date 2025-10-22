# Script untuk build APK di Windows
# Jalankan dengan: powershell -ExecutionPolicy Bypass -File build-apk.ps1

Write-Host "🚀 Building Gerhana Adventure Guide APK..." -ForegroundColor Green

# Check if Java is installed
try {
    $javaVersion = java -version 2>&1
    Write-Host "✅ Java found: $($javaVersion[0])" -ForegroundColor Green
} catch {
    Write-Host "❌ Java not found! Please install JDK 17+ and set JAVA_HOME" -ForegroundColor Red
    Write-Host "Download from: https://adoptium.net/" -ForegroundColor Yellow
    exit 1
}

# Build web app
Write-Host "📦 Building web application..." -ForegroundColor Blue
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Web build failed!" -ForegroundColor Red
    exit 1
}

# Sync with Android
Write-Host "🔄 Syncing with Android..." -ForegroundColor Blue
npx cap sync android
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Android sync failed!" -ForegroundColor Red
    exit 1
}

# Build APK
Write-Host "🔨 Building APK..." -ForegroundColor Blue
Set-Location android
.\gradlew.bat assembleDebug
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ APK build failed!" -ForegroundColor Red
    Set-Location ..
    exit 1
}

Set-Location ..

# Check if APK was created
$apkPath = "android\app\build\outputs\apk\debug\app-debug.apk"
if (Test-Path $apkPath) {
    $apkSize = (Get-Item $apkPath).Length / 1MB
    Write-Host "✅ APK created successfully!" -ForegroundColor Green
    Write-Host "📱 APK Location: $apkPath" -ForegroundColor Cyan
    Write-Host "📊 APK Size: $([math]::Round($apkSize, 2)) MB" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "🎉 Ready to install on Android device!" -ForegroundColor Green
    Write-Host "📲 Transfer APK to your phone and install it" -ForegroundColor Yellow
} else {
    Write-Host "❌ APK not found at expected location!" -ForegroundColor Red
    exit 1
}
