# 🏥 Radiguru APK Build - Complete Guide

## ✅ Everything is Ready to Build

Your Radiguru application is ready for production build. Follow these steps to get the APK.

---

## 📱 Build APK for Android (5 Steps)

### Step 1: Build Web App
```bash
npm run build
```

Wait for it to complete. You should see:
```
✓ built in 8.5s
```

### Step 2: Install Android Tools

**If you haven't already:**
1. Download [Android Studio](https://developer.android.com/studio)
2. Install it
3. Open Android Studio
4. Go to Tools → SDK Manager
5. Install "Android SDK" and "Android Emulator"

### Step 3: Sync with Capacitor
```bash
npx cap sync
```

This copies your web app to the Android native project.

### Step 4: Open Android Studio
```bash
npm run cap:build:android
```

Android Studio will open with your project ready to build.

### Step 5: Build APK in Android Studio

**For DEBUG APK (Testing):**
1. In Android Studio, go to: **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. Wait for the build to complete
3. You'll see a notification with the APK path

**APK Location:**
```
android/app/build/outputs/apk/debug/app-debug.apk
```

**For RELEASE APK (Distribution):**
1. In Android Studio, go to: **Build** → **Generate Signed Bundle / APK**
2. Click **APK** → **Next**
3. Create/Select keystore:
   - Keystore path: `./release.keystore`
   - Password: Create strong password
   - Key alias: `radiguru`
   - Validity: 25+ years
4. Select **Release** build variant
5. Click **Finish**

**APK Location:**
```
android/app/release/app-release.apk
```

---

## 📦 APK File Details

**Debug APK:**
- Size: ~80-120 MB
- Contains: All debug symbols
- Use: Testing on devices/emulators
- Can't upload to Play Store

**Release APK:**
- Size: ~40-60 MB
- Contains: Optimized code
- Use: Distribution on Play Store
- Can upload to Play Store

---

## 🚀 Run APK on Device

### Via USB Cable (Recommended)

```bash
# 1. Connect Android phone via USB
# 2. Enable USB debugging in Settings
# 3. Install APK
adb install -r android/app/build/outputs/apk/debug/app-debug.apk

# 4. Open app on phone - Radiguru icon will appear
# 5. Login with your account
# 6. Everything works!
```

### Via Android Emulator

```bash
# 1. Open Android Emulator from Android Studio
# 2. Run:
npm run cap:run:android

# 3. App will open in emulator
# 4. Test all features
```

### Manual Installation

1. Get the APK file
2. Transfer to Android phone
3. Open file manager
4. Tap the APK file
5. Click "Install"
6. Done!

---

## 🍎 Build IPA for iOS (Mac Only)

### Step 1-4: Same as Android

```bash
npm run build
npx cap sync
npm run cap:build:ios
```

### Step 5: Archive in Xcode

1. In Xcode, select **Generic iOS Device** (top left)
2. **Product** → **Archive**
3. Wait for completion
4. Click **Distribute App**
5. Follow the export wizard
6. Save IPA file

**IPA Location:**
```
[Your chosen location]/App.ipa
```

---

## 📋 Pre-Build Checklist

Before building, verify:

- [ ] `npm run build` completes successfully
- [ ] No console errors
- [ ] `.env` file exists with correct settings
- [ ] `capacitor.config.ts` is configured
- [ ] App version is updated in `package.json`
- [ ] All features tested in dev

---

## ✅ After Build - What to Do With APK

### Test It

```bash
# Install on your phone or emulator
adb install -r app-debug.apk

# Test:
# 1. Signup with test email
# 2. Verify OTP in console
# 3. Enter OTP in app
# 4. Login
# 5. Create post
# 6. Follow user
# 7. Check notifications
# 8. Everything works!
```

### Share It

```bash
# Option 1: Email
# Attach the APK file to email

# Option 2: Google Drive
# Upload to Drive, get shareable link

# Option 3: GitHub Release
# Create release, upload APK
git tag v1.0.0
git push origin v1.0.0

# Option 4: Direct Download Link
# Host on your server or file hosting
```

### Upload to Play Store

1. Create Google Play Developer account ($25)
2. Go to Google Play Console
3. Create app listing
4. Upload APK (Release version)
5. Add screenshots and description
6. Submit for review (24-48 hours)
7. Goes live!

---

## 🔧 Troubleshooting Builds

### "Build Failed - Gradle Error"

```bash
# Solution:
cd android
./gradlew clean
./gradlew sync
cd ..
npm run cap:sync
npm run cap:build:android
```

### "Android SDK Not Found"

```bash
# Set ANDROID_HOME:
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools

# Verify:
echo $ANDROID_HOME
```

### "APK Won't Install"

```bash
# Make sure app is not running:
adb shell am force-stop com.radiguru.app

# Reinstall:
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

### "App Crashes on Startup"

1. Check console: `adb logcat | grep radiguru`
2. Verify backend is running: `node server-v2.js`
3. Check `.env` in app
4. Rebuild: `npm run build && npx cap sync`

---

## 📊 Build Configuration Files

### `capacitor.config.ts`
```typescript
const config: CapacitorConfig = {
  appId: 'com.radiguru.app',
  appName: 'Radiguru',
  webDir: 'build',
  // ... rest of config
};
```

### `vite.config.ts`
```typescript
export default defineConfig({
  build: {
    outDir: 'build',
    emptyOutDir: true,
  },
  // ... rest of config
});
```

### `package.json` (Build Scripts)
```json
{
  "scripts": {
    "build": "vite build",
    "cap:sync": "cap sync",
    "cap:build:android": "cap copy && cap open android",
    "cap:run:android": "cap run android"
  }
}
```

---

## 🚀 Quick Build Command

Build everything in one command:

```bash
npm run build && npx cap sync && npm run cap:build:android
```

Then in Android Studio: **Build** → **Build APK(s)**

---

## 📱 Final APK Details

**App Information:**
- App Name: Radiguru
- Package: com.radiguru.app
- Version: 1.0.0
- Min SDK: 21 (Android 5+)
- Target SDK: 31+

**Features in APK:**
✅ Real account creation
✅ OTP email verification
✅ Beautiful login/signup screens
✅ Radiguru logo everywhere
✅ Create posts
✅ Follow users
✅ View notifications
✅ Direct messaging
✅ All features working

---

## 🎯 Your APK is Ready!

Follow the 5 steps above and you'll have a working APK in 15 minutes.

**Time to distribute Radiguru to the world!** 🏥✨

---

## 📞 Support

- Build issues? See Troubleshooting section
- Need APK signing help? Google "Android APK signing"
- Want to distribute? See "Upload to Play Store"
- Questions? Check `SETUP_PRODUCTION_SYSTEM.md`

