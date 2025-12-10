#!/bin/bash

# Medigram Android Build Script
# This script automates the Android APK build process

set -e

echo "=========================================="
echo "🚀 Medigram Android Build Script"
echo "=========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
echo -e "${YELLOW}✓ Checking prerequisites...${NC}"

if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js not found. Please install Node.js 16+${NC}"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo -e "${RED}✗ npm not found. Please install npm${NC}"
    exit 1
fi

# Check Android SDK
if [ -z "$ANDROID_HOME" ]; then
    echo -e "${YELLOW}⚠ ANDROID_HOME not set. Please set ANDROID_HOME environment variable.${NC}"
    echo "  macOS/Linux: export ANDROID_HOME=\$HOME/Android/Sdk"
    echo "  Windows: set ANDROID_HOME=%USERPROFILE%\AppData\Local\Android\Sdk"
    exit 1
fi

echo -e "${GREEN}✓ Prerequisites OK${NC}"

# Step 1: Build web app
echo ""
echo -e "${YELLOW}Step 1: Building web app...${NC}"
npm run build

if [ ! -d "build" ]; then
    echo -e "${RED}✗ Build failed - build directory not found${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Web app built successfully${NC}"

# Step 2: Sync with Capacitor
echo ""
echo -e "${YELLOW}Step 2: Syncing with Capacitor...${NC}"
npx cap sync

if [ ! -d "android" ]; then
    echo -e "${RED}✗ Capacitor sync failed - android directory not found${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Synced successfully${NC}"

# Step 3: Build APK
echo ""
echo -e "${YELLOW}Step 3: Building APK...${NC}"
echo "Note: Android Studio will open. Follow these steps:"
echo "  1. Wait for Gradle sync to complete"
echo "  2. Click Build → Build Bundle(s) / APK(s) → Build APK(s)"
echo "  3. Wait for completion"
echo "  4. APK location: android/app/build/outputs/apk/debug/app-debug.apk"
echo ""

npm run cap:build:android

echo ""
echo -e "${GREEN}✓ Android build process started${NC}"
echo "  Project opened in Android Studio"
echo ""
echo "After building, your APK will be at:"
echo "  android/app/build/outputs/apk/debug/app-debug.apk"
echo ""
echo "For Release APK:"
echo "  Build → Generate Signed Bundle / APK → APK → Follow prompts"
echo ""
