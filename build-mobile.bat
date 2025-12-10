@echo off
REM Radiguru Mobile Build Helper Script for Windows

echo.
echo ============================================================
echo         Radiguru Mobile App Builder (Windows)
echo      Build APK (Android) or IPA (iOS^)
echo ============================================================
echo.

REM Check if capacitor.config.ts exists
if not exist "capacitor.config.ts" (
    echo ERROR: capacitor.config.ts not found!
    echo Please run this script from the project root directory.
    pause
    exit /b 1
)

:menu
cls
echo.
echo ============================================================
echo         Radiguru Mobile App Builder
echo ============================================================
echo.
echo 1. Build Web App Only
echo 2. Build Android APK
echo 3. Build iOS IPA (requires Mac)
echo 4. Full Build (Web + Both Platforms)
echo 5. Sync to Native Projects
echo 6. Exit
echo.

set /p choice="Select option (1-6): "

if "%choice%"=="1" goto build_web
if "%choice%"=="2" goto build_android
if "%choice%"=="3" goto build_ios
if "%choice%"=="4" goto build_full
if "%choice%"=="5" goto sync_projects
if "%choice%"=="6" goto exit_script
goto menu

:build_web
echo.
echo Building web app...
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Build failed!
    pause
    exit /b 1
)
echo.
echo SUCCESS: Web build complete! Output in: build/
pause
goto menu

:build_android
echo.
echo Preparing Android build...
echo 1. Building web app...
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Build failed!
    pause
    exit /b 1
)
echo.
echo 2. Syncing with Android project...
call npx cap sync android
if %errorlevel% neq 0 (
    echo ERROR: Sync failed!
    pause
    exit /b 1
)
echo.
echo 3. Opening Android Studio...
echo.
echo Next steps in Android Studio:
echo   1. Wait for Gradle sync to complete
echo   2. Go to Build --^> Build Bundle(s) / APK(s) --^> Build APK(s)
echo   3. APK will be in: android\app\build\outputs\apk\debug\
echo.
call npm run cap:build:android
pause
goto menu

:build_ios
echo.
echo NOTE: iOS builds require macOS with Xcode installed!
echo This option is only for reference. Please use a Mac for iOS builds.
echo.
pause
goto menu

:build_full
echo.
echo Starting full build process...
echo.
echo Step 1: Building web app...
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Web build failed!
    pause
    exit /b 1
)
echo SUCCESS: Web build complete!
echo.
echo Step 2: Syncing with Android...
call npx cap sync android
if %errorlevel% neq 0 (
    echo ERROR: Android sync failed!
    pause
    exit /b 1
)
echo SUCCESS: Android sync complete!
echo.
echo Step 3: Syncing with iOS...
call npx cap sync ios
if %errorlevel% neq 0 (
    echo ERROR: iOS sync failed!
    pause
    exit /b 1
)
echo SUCCESS: iOS sync complete!
echo.
echo ============================================================
echo Full build preparation complete!
echo.
echo Your native projects are ready:
echo   android/ - Ready for Android Studio
echo   ios/     - Ready for Xcode (on Mac)
echo.
echo Next steps:
echo   Android: npm run cap:build:android
echo   iOS (on Mac): npm run cap:build:ios
echo ============================================================
echo.
pause
goto menu

:sync_projects
echo.
echo Syncing all changes to native projects...
call npx cap sync
if %errorlevel% neq 0 (
    echo ERROR: Sync failed!
    pause
    exit /b 1
)
echo SUCCESS: Sync complete!
pause
goto menu

:exit_script
echo Goodbye!
exit /b 0
