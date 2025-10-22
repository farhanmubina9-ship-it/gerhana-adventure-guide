@echo off
echo 🚀 Building Gerhana Adventure Guide APK...

REM Check if Java is installed
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Java not found! Please install JDK 17+ and set JAVA_HOME
    echo Download from: https://adoptium.net/
    pause
    exit /b 1
)

echo ✅ Java found!

REM Build web app
echo 📦 Building web application...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Web build failed!
    pause
    exit /b 1
)

REM Sync with Android
echo 🔄 Syncing with Android...
call npx cap sync android
if %errorlevel% neq 0 (
    echo ❌ Android sync failed!
    pause
    exit /b 1
)

REM Build APK
echo 🔨 Building APK...
cd android
call gradlew.bat assembleDebug
if %errorlevel% neq 0 (
    echo ❌ APK build failed!
    cd ..
    pause
    exit /b 1
)
cd ..

REM Check if APK was created
if exist "android\app\build\outputs\apk\debug\app-debug.apk" (
    echo ✅ APK created successfully!
    echo 📱 APK Location: android\app\build\outputs\apk\debug\app-debug.apk
    echo 🎉 Ready to install on Android device!
    echo 📲 Transfer APK to your phone and install it
) else (
    echo ❌ APK not found at expected location!
    pause
    exit /b 1
)

pause
