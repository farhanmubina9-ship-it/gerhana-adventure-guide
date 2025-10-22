# 📱 Panduan Membuat APK - Gerhana Adventure Guide

## 🎯 Overview
Aplikasi **Gerhana Adventure Guide** sudah dikonfigurasi untuk bisa dibuat menjadi APK Android yang dapat diinstall di HP dan berfungsi offline.

## ✅ Yang Sudah Dikonfigurasi
- ✅ Capacitor untuk Android
- ✅ Service Worker untuk offline functionality
- ✅ PWA manifest untuk installasi
- ✅ Build production sudah siap
- ✅ Android project sudah dibuat

## 🔧 Prerequisites (Yang Perlu Diinstall)

### 1. Java Development Kit (JDK)
```bash
# Download JDK 17 atau yang lebih baru dari:
# https://www.oracle.com/java/technologies/downloads/
# atau
# https://adoptium.net/

# Set JAVA_HOME environment variable:
# Windows: System Properties > Environment Variables > JAVA_HOME = C:\Program Files\Java\jdk-17
# Linux/Mac: export JAVA_HOME=/path/to/jdk-17
```

### 2. Android Studio (Opsional tapi Direkomendasikan)
```bash
# Download dari: https://developer.android.com/studio
# Install Android SDK melalui Android Studio
# Set ANDROID_HOME environment variable
```

## 🚀 Cara Membuat APK

### Metode 1: Menggunakan Android Studio (Termudah)
```bash
# 1. Build aplikasi
npm run build

# 2. Sync dengan Android
npm run android:sync

# 3. Buka Android Studio
npm run android:build
# atau manual: npx cap open android

# 4. Di Android Studio:
# - Tunggu Gradle sync selesai
# - Klik Build > Build Bundle(s) / APK(s) > Build APK(s)
# - APK akan tersimpan di: android/app/build/outputs/apk/debug/
```

### Metode 2: Menggunakan Command Line
```bash
# Pastikan Java sudah terinstall dan JAVA_HOME sudah diset

# 1. Build aplikasi
npm run build

# 2. Sync dengan Android
npm run android:sync

# 3. Build APK Debug
cd android
gradlew.bat assembleDebug  # Windows
# atau
./gradlew assembleDebug    # Linux/Mac

# 4. APK akan tersimpan di:
# android/app/build/outputs/apk/debug/app-debug.apk
```

### Metode 3: Build Release APK (Untuk Production)
```bash
# 1. Generate keystore (hanya sekali)
keytool -genkey -v -keystore gerhana-release-key.keystore -alias gerhana -keyalg RSA -keysize 2048 -validity 10000

# 2. Edit android/app/build.gradle untuk signing config

# 3. Build release APK
cd android
gradlew.bat assembleRelease  # Windows
# atau
./gradlew assembleRelease    # Linux/Mac
```

## 📁 Lokasi File APK
Setelah build berhasil, APK akan tersimpan di:
- **Debug APK**: `android/app/build/outputs/apk/debug/app-debug.apk`
- **Release APK**: `android/app/build/outputs/apk/release/app-release.apk`

## 📲 Cara Install di HP
1. Transfer file APK ke HP (via USB, email, atau cloud storage)
2. Di HP, buka Settings > Security > Enable "Install from Unknown Sources"
3. Buka file APK dan tap "Install"
4. Aplikasi akan terinstall dan bisa digunakan offline!

## 🔧 Troubleshooting

### Error: JAVA_HOME is not set
```bash
# Windows (PowerShell):
$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
$env:PATH += ";$env:JAVA_HOME\bin"

# Windows (Command Prompt):
set JAVA_HOME=C:\Program Files\Java\jdk-17
set PATH=%PATH%;%JAVA_HOME%\bin

# Linux/Mac:
export JAVA_HOME=/path/to/jdk-17
export PATH=$PATH:$JAVA_HOME/bin
```

### Error: Android SDK not found
```bash
# Install Android SDK melalui Android Studio atau:
# Download Android SDK Command Line Tools
# Set ANDROID_HOME environment variable
```

### Error: Gradle build failed
```bash
# Bersihkan cache:
cd android
gradlew.bat clean  # Windows
./gradlew clean    # Linux/Mac

# Lalu build lagi:
gradlew.bat assembleDebug
```

## 🌟 Fitur Offline
Aplikasi sudah dikonfigurasi dengan:
- ✅ Service Worker untuk caching
- ✅ Offline-first architecture
- ✅ Semua assets (gambar, CSS, JS) di-cache
- ✅ Bisa digunakan tanpa internet setelah install pertama

## 📱 Testing APK
1. Install APK di HP Android
2. Buka aplikasi
3. Test semua fitur:
   - Materi pembelajaran
   - Quiz
   - Certificate
   - Prayer steps
4. Matikan internet dan test lagi - harus tetap berfungsi!

## 🎉 Selamat!
Aplikasi **Gerhana Adventure Guide** Anda sudah siap untuk didistribusikan sebagai APK Android yang dapat digunakan offline di HP!

---
**Note**: Untuk distribusi ke Play Store, Anda perlu membuat signed APK dengan keystore yang aman.
