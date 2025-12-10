@echo off
REM Medigram Android Build Script for Windows
REM This script automates the Android APK build process

setlocal enabledelayedexpansion

echo.
echo ==========================================
echo ^0^1^4Medigram Android Build Script ^0^0^7
echo ==========================================
echo.

REM Check prerequisites
echo Checking prerequisites...

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found. Please install Node.js 16+
    exit /b 1
)

where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: npm not found. Please install npm
    exit /b 1
)

if not defined ANDROID_HOME (
    echo ERROR: ANDROID_HOME not set
    echo Please set ANDROID_HOME environment variable
    echo Example: set ANDROID_HOME=C:\Users\YourUsername\AppData\Local\Android\Sdk
    exit /b 1
)

echo Prerequisites OK
echo.

REM Step 1: Build web app
echo Step 1: Building web app...
call npm run build

if not exist "build" (
    echo ERROR: Build failed - build directory not found
    exit /b 1
)
echo Web app built successfully
echo.

REM Step 2: Sync with Capacitor
echo Step 2: Syncing with Capacitor...
call npx cap sync

if not exist "android" (
    echo ERROR: Capacitor sync failed - android directory not found
    exit /b 1
)
echo Synced successfully
echo.

REM Step 3: Build APK
echo Step 3: Building APK...
echo Note: Android Studio will open. Follow these steps:
echo   1. Wait for Gradle sync to complete
echo   2. Click Build -^> Build Bundle^(s^) / APK^(s^) -^> Build APK^(s^)
echo   3. Wait for completion
echo   4. APK location: android\app\build\outputs\apk\debug\app-debug.apk
echo.

call npm run cap:build:android

echo.
echo Android build process started
echo   Project opened in Android Studio
echo.
echo After building, your APK will be at:
echo   android\app\build\outputs\apk\debug\app-debug.apk
echo.
echo For Release APK:
echo   Build -^> Generate Signed Bundle / APK -^> APK -^> Follow prompts
echo.

pause
