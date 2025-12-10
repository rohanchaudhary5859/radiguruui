# 📦 Medigram - Build Artifacts & Download Instructions

This guide explains how to build and download your Medigram app for Android and iOS.

## 🎯 Overview

There are three versions of Medigram:
1. **Web App** - Runs in browser
2. **Android APK** - Runs on Android phones
3. **iOS IPA** - Runs on iPhones (macOS required to build)

---

## 🌐 Web App

The web app is already built and optimized.

### Download Web App

```bash
# The web app is built in the 'build/' directory
# You can deploy it to:
# - Netlify (drag & drop)
# - Vercel (push to GitHub)
# - Any web server (copy build/ folder)

# To view locally:
npm run dev
# Open http://localhost:5173
```

### Deploy Web App

#### Netlify (Easiest)
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=build
```

#### Vercel
```bash
npm install -g vercel
npm run build
vercel --prod
```

#### GitHub Pages
1. Push to GitHub
2. Enable GitHub Pages in repo settings
3. Set source to `/build` folder

---

## 🤖 Android APK

### Quick Build (Recommended)

#### macOS/Linux
```bash
chmod +x build-android.sh
./build-android.sh
```

#### Windows
```bash
build-android.bat
```

### Manual Build

**Prerequisites:**
- Android Studio installed
- Android SDK 21+
- JDK 11+
- ANDROID_HOME environment variable set

**Steps:**
```bash
# 1. Build web app
npm run build

# 2. Sync with Capacitor
npx cap sync

# 3. Open Android Studio
npm run cap:build:android

# 4. In Android Studio:
#    Build → Build Bundle(s) / APK(s) → Build APK(s)

# 5. APK location:
#    android/app/build/outputs/apk/debug/app-debug.apk
```

### APK Locations

**Debug APK** (for testing):
```
android/app/build/outputs/apk/debug/app-debug.apk
Size: ~80-120 MB
```

**Release APK** (for distribution):
```
android/app/release/app-release.apk
Size: ~40-60 MB
```

### Download Debug APK

After building in Android Studio:
1. Find the APK at: `android/app/build/outputs/apk/debug/app-debug.apk`
2. Copy to your computer
3. Send via email, cloud storage, or file transfer
4. Users can install by opening the .apk file on their Android phone

### Download Release APK

For production distribution:
```bash
# In Android Studio:
Build → Generate Signed Bundle / APK → APK → Follow prompts

# APK will be at:
android/app/release/app-release.apk
```

### Install APK on Device

```bash
# Via USB (recommended)
adb install -r android/app/build/outputs/apk/debug/app-debug.apk

# Or manually on phone:
# 1. Copy app-debug.apk to phone via USB
# 2. Enable "Unknown Sources" in Settings
# 3. Open file manager and tap the APK file
# 4. Follow installation prompts
```

### Publish to Google Play Store

1. Create Google Play Developer account ($25)
2. Create app listing
3. Upload APK/AAB file
4. Add screenshots, description
5. Submit for review (24-48 hours)
6. App goes live!

---

## 🍎 iOS IPA (macOS Only)

⚠️ **Note:** iOS development REQUIRES macOS and Xcode. You cannot build iOS apps on Windows or Linux.

### Quick Build

```bash
chmod +x build-ios.sh
./build-ios.sh
```

### Manual Build

**Prerequisites:**
- macOS 11+
- Xcode 13+
- CocoaPods
- Apple Developer Account (free or $99/year for distribution)

**Steps:**
```bash
# 1. Build web app
npm run build

# 2. Sync with Capacitor
npx cap sync ios

# 3. Install CocoaPods
cd ios/App && pod install && cd ../../

# 4. Open Xcode
npm run cap:build:ios

# 5. In Xcode:
#    a. Select Generic iOS Device
#    b. Product → Archive
#    c. Click Distribute App
#    d. Choose distribution method
#    e. Complete export

# 6. IPA location:
#    [Your chosen location]/App.ipa
```

### IPA Locations

**Development IPA** (for testing):
```
[Your chosen location]/App.ipa
Size: ~60-150 MB
```

### Download IPA

After building in Xcode:
1. Xcode will save the IPA in your chosen location
2. Look for a file named `App.ipa`
3. Can be distributed via:
   - TestFlight (Apple beta testing)
   - App Store (production)
   - Email/cloud (enterprise)

### Install IPA on Device

**Option 1: TestFlight (Recommended)**
1. Upload IPA to App Store Connect
2. Go to TestFlight
3. Add testers' email addresses
4. Testers download from TestFlight app

**Option 2: Transporter**
1. Download Transporter app
2. Sign in with Apple ID
3. Drag & drop IPA
4. Click Deliver

**Option 3: Xcode**
1. Connect iPhone to Mac
2. In Xcode: Window → Devices and Simulators
3. Select your device
4. Drag & drop IPA

### Publish to Apple App Store

1. Create Apple Developer account ($99/year)
2. Create app in App Store Connect
3. Upload IPA via Transporter
4. Add app details:
   - Name, description, keywords
   - Category, privacy policy
   - Screenshots, app preview video
5. Submit for review (24-48 hours)
6. App goes live!

---

## 📊 Build Size Reference

| Platform | Type | Size |
|----------|------|------|
| Web App | Production | ~1.3 MB |
| Android | Debug APK | 80-120 MB |
| Android | Release APK | 40-60 MB |
| iOS | Debug IPA | 100-180 MB |
| iOS | Release IPA | 60-100 MB |

*Sizes vary based on included assets and dependencies*

---

## 🔗 Download Links & Sharing

### Share APK with Others

```bash
# Email
# Attach android/app/build/outputs/apk/debug/app-debug.apk

# Cloud Storage (Google Drive, Dropbox, etc.)
# Upload APK and share link

# GitHub Releases
git tag v1.0.0-android-debug
git push origin v1.0.0-android-debug
# Then upload APK to GitHub Releases

# QR Code Generator
# Convert APK download link to QR code:
# https://qr-code-generator.com/
```

### Create Installation Instructions

```text
🏥 Medigram Installation Instructions

1. Download the app:
   https://[your-link]/app-debug.apk

2. Open the downloaded file (or file manager)

3. If prompted, enable "Install from unknown sources"
   Settings → Security → Unknown sources → ON

4. Tap "Install"

5. After installation, tap "Open"

6. Sign up or login with your email

Enjoy! 🎉

For issues, contact: support@medigram.com
```

---

## 🚀 Automated Distribution

### GitHub Actions

Create `.github/workflows/build.yml`:
```yaml
name: Build Medigram
on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - run: npx cap sync
      - uses: actions/upload-artifact@v2
        with:
          name: web-build
          path: build/
```

### Google Play Store - Manual Upload

```bash
# Build release APK
npm run build
npx cap sync
npm run cap:build:android

# In Android Studio:
# Build → Generate Signed Bundle / APK → APK → Create/Select keystore

# Then upload to Play Store:
# https://play.google.com/console/
```

### Apple App Store - Manual Upload

```bash
# Build release IPA
npm run build
npx cap sync
npm run cap:build:ios

# In Xcode:
# Product → Archive → Distribute App → App Store

# Or use Transporter:
# https://apps.apple.com/us/app/transporter/id1450874784
```

---

## 📋 Pre-Release Checklist

Before distributing your app:

- [ ] Test all features on real device
- [ ] Check backend is deployed and running
- [ ] Update version numbers
- [ ] Add changelog
- [ ] Create screenshots (phones & tablets)
- [ ] Write compelling description
- [ ] Set up privacy policy
- [ ] Set up terms of service
- [ ] Test on multiple device sizes
- [ ] Test offline functionality
- [ ] Check app permissions
- [ ] Verify all links work
- [ ] Test authentication flow
- [ ] Test messaging & notifications
- [ ] Profile & test for performance

---

## 🔐 Signing Your Apps

### Android Signing

**Create Keystore (one-time):**
```bash
# In Android Studio:
# Build → Generate Signed Bundle / APK

# OR command line:
keytool -genkey -v -keystore release.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias medigram-release
```

**Use in builds:**
- Android Studio will handle signing automatically
- Keep keystore file secure
- Back up keystore file in safe location
- Never commit keystore to git

### iOS Signing

**Certificate Setup:**
1. Go to [Apple Developer](https://developer.apple.com/)
2. Create Development Certificate
3. Create Provisioning Profile
4. Download both
5. Import into Xcode
6. Select Team in Signing & Capabilities

---

## 🎯 Distribution Channels

### Direct Download
- Users download APK/IPA directly
- Save file to phone/computer
- Open and install
- **Pros:** No app store review
- **Cons:** Users must enable unknown sources

### Google Play Store
- Largest Android app store
- Built-in updates
- User reviews & ratings
- Monetization options
- **Cost:** $25 one-time
- **Review time:** 24-48 hours

### Apple App Store
- Only way to distribute iOS apps
- Built-in updates & monetization
- User reviews & ratings
- **Cost:** $99/year developer membership
- **Review time:** 24-48 hours

### TestFlight (iOS)
- Apple's beta testing platform
- Gather feedback before release
- Limited to 10,000 testers
- Free
- **Perfect for:** Pre-release testing

### Firebase App Distribution
- Free alternative for internal testing
- Share builds with team
- Analytics and crash reporting
- **Perfect for:** QA and internal testing

---

## 📊 Monitoring & Analytics

After release, monitor:
- **Crash Reports** - Sentry, Firebase
- **User Analytics** - Google Analytics, Mixpanel
- **Performance** - Lighthouse, WebPageTest
- **User Reviews** - Play Store, App Store
- **Feedback** - In-app surveys, user emails

---

## 🔄 Updates & Maintenance

### Update Process

1. Make code changes in `src/`
2. Test locally: `npm run dev`
3. Build: `npm run build`
4. Sync: `npx cap sync`
5. Rebuild APK/IPA in Android Studio/Xcode
6. Increment version number
7. Test on devices
8. Submit to stores

### Version Numbering

Update these files:
- `package.json` - `"version": "1.0.1"`
- `capacitor.config.ts` - `appVersion: "1.0.1"`
- Android - `android/app/build.gradle` - `versionCode` & `versionName`
- iOS - Xcode - Version & Build number

---

## 📞 Support

If you encounter issues during build/distribution:

1. **Check Logs** - Review build logs for errors
2. **Clean Build** - `npm run build && npx cap sync`
3. **Clear Cache** - `npm cache clean --force`
4. **Reinstall** - `rm -rf node_modules && npm install`
5. **Check Docs** - Review DEPLOYMENT_AND_BUILD_GUIDE.md
6. **Community** - Search GitHub issues or Stack Overflow

---

## 🎉 Success Checklist

✅ Web app builds without errors
✅ Android APK builds and installs
✅ iOS IPA builds and installs
✅ Backend server runs successfully
✅ App can sign up new users
✅ All features work on real device
✅ Backend is deployed
✅ VITE_API_URL points to production
✅ Version numbers updated
✅ App signing credentials secured
✅ Submitted to app stores
✅ Listed on Play Store / App Store

You're ready to launch! 🚀

---

**Happy Building & Distributing!** 🎊
