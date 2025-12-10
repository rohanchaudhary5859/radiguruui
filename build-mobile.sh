#!/bin/bash

# Radiguru Mobile Build Helper Script
# This script helps build APK and IPA files

echo "╔════════════════════════════════════════════════════════╗"
echo "║        Radiguru Mobile App Builder                     ║"
echo "║     Build APK (Android) or IPA (iOS)                  ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Check if we're in the right directory
if [ ! -f "capacitor.config.ts" ]; then
    echo "❌ Error: capacitor.config.ts not found!"
    echo "Please run this script from the project root directory."
    exit 1
fi

PS3='Select what you want to build: '
options=("Build Web App Only" "Build Android APK" "Build iOS IPA" "Full Build (Web + Both Platforms)" "Sync to Native Projects" "Exit")

select opt in "${options[@]}"
do
    case $opt in
        "Build Web App Only")
            echo ""
            echo "🔨 Building web app..."
            npm run build
            echo "✅ Web build complete! Output in: build/"
            break
            ;;
        "Build Android APK")
            echo ""
            echo "📱 Preparing Android build..."
            echo "1️⃣  Building web app..."
            npm run build
            echo "2️⃣  Syncing with Android project..."
            npx cap sync android
            echo "3️⃣  Opening Android Studio..."
            echo ""
            echo "📝 Next steps in Android Studio:"
            echo "   1. Wait for Gradle sync to complete"
            echo "   2. Go to Build → Build Bundle(s) / APK(s) → Build APK(s)"
            echo "   3. APK will be in: android/app/build/outputs/apk/debug/"
            echo ""
            npm run cap:build:android
            break
            ;;
        "Build iOS IPA")
            echo ""
            if [[ "$OSTYPE" != "darwin"* ]]; then
                echo "❌ Error: iOS builds require macOS!"
                echo "Please use a Mac with Xcode installed."
                exit 1
            fi
            echo "🍎 Preparing iOS build..."
            echo "1️⃣  Building web app..."
            npm run build
            echo "2️⃣  Syncing with iOS project..."
            npx cap sync ios
            echo "3️⃣  Opening Xcode..."
            echo ""
            echo "📝 Next steps in Xcode:"
            echo "   1. Select 'Generic iOS Device' at the top"
            echo "   2. Go to Product → Archive"
            echo "   3. In Organizer, click 'Distribute App'"
            echo "   4. Select 'Ad Hoc' or 'App Store' and follow the steps"
            echo ""
            npm run cap:build:ios
            break
            ;;
        "Full Build (Web + Both Platforms)")
            echo ""
            echo "🚀 Starting full build process..."
            echo ""
            echo "📦 Step 1: Building web app..."
            npm run build
            if [ $? -ne 0 ]; then
                echo "❌ Web build failed!"
                exit 1
            fi
            echo "✅ Web build complete!"
            echo ""
            echo "📱 Step 2: Syncing with Android..."
            npx cap sync android
            echo "✅ Android sync complete!"
            echo ""
            echo "🍎 Step 3: Syncing with iOS..."
            npx cap sync ios
            echo "✅ iOS sync complete!"
            echo ""
            echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
            echo "✅ Full build preparation complete!"
            echo ""
            echo "Your native projects are ready:"
            echo "  📁 android/ - Ready for Android Studio"
            echo "  📁 ios/     - Ready for Xcode"
            echo ""
            echo "Next steps:"
            echo "  Android: npm run cap:build:android"
            echo "  iOS:     npm run cap:build:ios (requires Mac)"
            echo ""
            break
            ;;
        "Sync to Native Projects")
            echo ""
            echo "🔄 Syncing all changes to native projects..."
            npx cap sync
            echo "✅ Sync complete!"
            break
            ;;
        "Exit")
            echo "Goodbye! 👋"
            break
            ;;
        *) echo "Invalid option $REPLY";;
    esac
done
