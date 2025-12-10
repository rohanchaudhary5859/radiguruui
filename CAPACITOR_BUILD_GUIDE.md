# Radiguru Capacitor Build Guide

This guide will help you build APK (Android) and IPA (iOS) versions of the Radiguru app.

## Prerequisites

### For Android APK:
- Java Development Kit (JDK) 11 or higher
- Android Studio & Android SDK
- Gradle (comes with Android Studio)
- Environment variables set:
  - `JAVA_HOME` pointing to JDK installation
  - `ANDROID_HOME` pointing to Android SDK location

### For iOS IPA:
- macOS with Xcode installed (requires Mac)
- Xcode Command Line Tools
- CocoaPods: `sudo gem install cocoapods`
- Apple Developer Account
- Apple Developer Certificate and Provisioning Profile

## Quick Start After Setup

### 1. Build the Web App
```bash
npm run build
```

### 2. Sync with Native Platforms
```bash
npx cap sync
```

## Building Android APK

### Step 1: Prepare the Environment
```bash
# Ensure Android SDK is properly installed and paths are set
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/tools/bin:$ANDROID_HOME/platform-tools
```

### Step 2: Open Android Studio Project
```bash
npm run cap:build:android
```
This opens Android Studio with the android project.

### Step 3: Build APK in Android Studio

**For Debug APK (Testing):**
1. Go to Build menu → Build Bundle(s) / APK(s) → Build APK(s)
2. Wait for the build to complete
3. You'll see a notification with the APK path
4. APK location: `android/app/build/outputs/apk/debug/app-debug.apk`

**For Release APK (Production):**
1. Go to Build menu → Generate Signed Bundle / APK
2. Select "APK"
3. Click Next
4. Provide keystore information:
   - If you have a keystore: Click "Choose existing..."
   - If not: Click "Create new..."
     - Keystore path: `release.keystore` (in project root)
     - Password: Create a strong password
     - Key alias: `radiguru`
     - Key password: Same or different password
     - Validity: 25+ years
     - Fill in certificate details
5. Select "Release" build variant
6. Uncheck "V1 (Jar Signature)" if using Android 9+
7. Check "V2 (Full APK Signature)"
8. Click Finish
9. APK location: `android/app/release/app-release.apk`

### Step 4: Test the APK
Connect an Android device via USB and run:
```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

## Building iOS IPA (macOS Only)

### Step 1: Prepare iOS Project
```bash
npm run build
npx cap copy ios
npm run cap:build:ios
```
This opens Xcode with the iOS project.

### Step 2: Configure in Xcode

1. **Set Bundle Identifier:**
   - Select "App" in project navigator
   - Under "Targets", select "App"
   - Go to "General" tab
   - Set Bundle Identifier to: `com.radiguru.app`

2. **Set Team:**
   - Go to "Signing & Capabilities"
   - Select your Apple Developer Team
   - Xcode will automatically manage provisioning

3. **Set Build Settings:**
   - Go to "Build Settings"
   - Set "iOS Deployment Target" to 12.0 or higher

### Step 3: Build Archive

1. Select Generic iOS Device in the scheme selector (top of Xcode)
2. Go to Product menu → Archive
3. Wait for the build to complete
4. The Organizer window opens showing your archive
5. Select your archive and click "Distribute App"

### Step 4: Export IPA

1. In the Distribute App dialog:
   - Select "Ad Hoc" or "App Store" distribution method
   - Click Next
2. Select signing options:
   - "Automatically manage signing" should be checked
3. Click Next
4. Select export options as needed
5. Click Next
6. Select save location
7. Click Export
8. IPA file will be saved with name like: `App.ipa`

## Alternative: Command Line Building

### Android (via Gradle)
```bash
cd android
./gradlew assembleDebug      # Debug APK
./gradlew assembleRelease    # Release APK
cd ..
```
Find APK in: `android/app/build/outputs/apk/`

### iOS (via xcodebuild - macOS only)
```bash
cd ios/App
xcodebuild -workspace App.xcworkspace -scheme App -configuration Release -archivePath build/App.xcarchive archive
xcodebuild -exportArchive -archivePath build/App.xcarchive -exportOptionsPlist exportOptions.plist -exportPath build/
cd ../../
```

## Troubleshooting

### Android Issues

**"Android SDK not found"**
- Set `ANDROID_HOME` environment variable
- Verify Android SDK is installed in Android Studio

**"Gradle sync failed"**
- In Android Studio: File → Sync Now
- Or run: `cd android && ./gradlew clean && cd ..`

**"Build fails with version mismatch"**
- Update Gradle wrapper: `cd android && ./gradlew wrapper --gradle-version=latest && cd ..`

### iOS Issues

**"Pod install failed"**
```bash
cd ios/App
rm -rf Pods Podfile.lock
pod install
cd ../../
```

**"Code signing issues"**
- Ensure Apple Developer Certificate is installed in Keychain
- Check Team ID matches certificate
- Go to Xcode: Preferences → Accounts → Manage Certificates

**"Cannot open in Simulator"**
- Xcode menu → Preferences → Locations
- Set "Command Line Tools" to your Xcode version

## After Building

### Testing APK
```bash
adb install -r path/to/app-debug.apk
```

### Distributing to Users

**For Android:**
- Upload `app-release.apk` to Google Play Store or distribute directly
- File size: Typically 50-150 MB depending on assets

**For iOS:**
- Upload `App.ipa` to App Store via Transporter app
- Or distribute via TestFlight for testing
- Must enroll in Apple Developer Program ($99/year)

## Updating Apps

When you make changes:
1. Run: `npm run build`
2. Run: `npx cap sync`
3. Rebuild APK/IPA with same steps as above
4. Increment version in `package.json` and native project settings

## Key Files Modified

- `capacitor.config.ts` - Capacitor configuration
- `package.json` - Build scripts added
- `vite.config.ts` - Build optimization for Capacitor
- `android/` - Generated Android native project
- `ios/` - Generated iOS native project

## Support Resources

- Capacitor Docs: https://capacitorjs.com/docs
- Android Build: https://developer.android.com/studio/build
- iOS Build: https://developer.apple.com/documentation/xcode
