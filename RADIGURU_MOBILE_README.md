# 🏥 Radiguru Mobile App - Complete Build Guide

Transform your Radiguru healthcare app into native iOS and Android applications!

## 📋 Table of Contents

- [What's Included](#whats-included)
- [System Requirements](#system-requirements)
- [Quick Start](#quick-start)
- [Building for Android](#building-for-android)
- [Building for iOS](#building-for-ios)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Troubleshooting](#troubleshooting)

---

## 🎯 What's Included

Your Radiguru app has been successfully set up with Capacitor, enabling:

✅ **One Codebase** - Write React code once, deploy to iOS and Android
✅ **Web + Native** - App works as web, iOS, and Android simultaneously  
✅ **Modern Stack** - React 18 + Vite + TailwindCSS + Radix UI
✅ **Full Features** - All healthcare features included
✅ **Mobile Optimized** - Touch-friendly, responsive design
✅ **Radiguru Branding** - Logo and custom colors integrated

### Included Components

- **Authentication** - Email/password login with Supabase
- **Social Features** - Posts, reels, stories, messaging
- **Medical Features** - Doctor profiles, specialties, hospital info
- **UI Components** - Modern cards, modals, forms, charts
- **Real-time Updates** - WebSockets for messaging

---

## 💻 System Requirements

### For Both Platforms

- **Node.js** 16+ and npm
- **Git** (for version control)

### For Android APK

- **Android Studio** 2021.3 or later
- **Android SDK** API 21+ (Android 5+)
- **Java Development Kit (JDK)** 11+
- **Gradle** (included with Android Studio)
- **2-4 GB** free disk space

### For iOS IPA (Mac Only)

- **macOS** 11.0 or later
- **Xcode** 13+ with Command Line Tools
- **CocoaPods** (run: `sudo gem install cocoapods`)
- **Apple Developer Account** (free or paid, required for distribution)
- **4-8 GB** free disk space

---

## 🚀 Quick Start

### 1. Initial Setup

```bash
# Install dependencies (already done)
npm install

# Build web app for mobile
npm run build

# Sync with native platforms
npx cap sync
```

### 2. Open in IDE and Build

**For Android:**
```bash
npm run cap:build:android
```
Then in Android Studio: Build → Build Bundle(s) / APK(s) → Build APK(s)

**For iOS (Mac only):**
```bash
npm run cap:build:ios
```
Then in Xcode: Product → Archive

---

## 📱 Building for Android

### Prerequisites Checklist

- [ ] Android Studio installed
- [ ] Android SDK installed
- [ ] JDK 11+ installed
- [ ] `ANDROID_HOME` environment variable set
- [ ] Emulator or device connected

### Step-by-Step Build

#### 1. Prepare Your Environment

**Windows:**
```bash
set ANDROID_HOME=%USERPROFILE%\AppData\Local\Android\Sdk
set PATH=%PATH%;%ANDROID_HOME%\tools;%ANDROID_HOME%\platform-tools
```

**Mac/Linux:**
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

#### 2. Build the Web App

```bash
npm run build
```

Output: `build/` directory with all assets

#### 3. Open Android Project

```bash
npm run cap:build:android
```

This opens Android Studio with your project ready.

#### 4. Build Debug APK

In Android Studio:
1. Wait for Gradle sync (usually automatic)
2. Click **Build** menu → **Build Bundle(s) / APK(s)** → **Build APK(s)**
3. Wait for build to complete
4. You'll see a success notification

**Location:** `android/app/build/outputs/apk/debug/app-debug.apk`

**File Size:** ~50-100 MB

#### 5. Test on Device

Connect via USB and install:
```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

### Building Release APK (for Distribution)

In Android Studio:
1. Click **Build** menu → **Generate Signed Bundle / APK**
2. Choose **APK**
3. Create or select keystore:
   ```
   Keystore path: ./release.keystore
   Password: [Your secure password]
   Key Alias: radiguru_key
   Validity: 25+ years
   ```
4. Select **Release** build variant
5. Check both **V1** and **V2** signature versions
6. Click **Finish**

**Location:** `android/app/release/app-release.apk`

### Upload to Google Play Store

1. Create Google Play Developer account ($25 one-time)
2. Create app listing
3. Upload APK to internal testing first
4. Gather feedback
5. Promote to production

---

## 🍎 Building for iOS (macOS Only)

### Prerequisites Checklist

- [ ] Mac with macOS 11+
- [ ] Xcode 13+ installed
- [ ] Command Line Tools installed (`xcode-select --install`)
- [ ] CocoaPods installed (`sudo gem install cocoapods`)
- [ ] Apple Developer Account
- [ ] Apple Developer Certificate

### Step-by-Step Build

#### 1. Prepare Your Environment

```bash
# Install CocoaPods if not already installed
sudo gem install cocoapods

# Verify Xcode is properly installed
xcode-select --install
```

#### 2. Build the Web App

```bash
npm run build
```

#### 3. Open iOS Project

```bash
npm run cap:build:ios
```

This opens Xcode with your project.

#### 4. Configure Signing

In Xcode:
1. Click **App** in the project navigator
2. Under **Targets**, select **App**
3. Go to **Signing & Capabilities** tab
4. Under **Team**, select your Apple Developer Team
5. Xcode will automatically create provisioning profile

#### 5. Build Archive

1. At the top of Xcode window, select **Generic iOS Device**
2. Click **Product** menu → **Archive**
3. Wait for build to complete
4. Organizer window opens automatically
5. Click **Distribute App**

#### 6. Export IPA

In the Distribution dialog:
1. Choose distribution method:
   - **Ad Hoc** - for testing on specific devices
   - **App Store** - for App Store distribution
   - **Enterprise** - for enterprise distribution
2. Click **Next**
3. Configure signing (auto-manage should be enabled)
4. Click **Next** → **Next**
5. Choose save location
6. Click **Export**

**Output:** `App.ipa` file (~60-150 MB)

### Upload to App Store

1. Create Apple Developer account ($99/year)
2. Create app listing in App Store Connect
3. Use **Transporter** app to upload IPA
4. Or use **TestFlight** for beta testing

---

## 📁 Project Structure

```
radiguru/
├── src/
│   ├── components/
│   │   ├── screens/          # Page components
│   │   ├── ui/               # UI components (Radix UI based)
│   │   └── ...
│   ├── contexts/
│   │   └── AppContext.tsx    # Global state management
│   ├── utils/
│   │   └── api.ts            # API calls
│   ├── styles/
│   │   └── globals.css       # Global styles
│   ├── App.tsx               # Main app component
│   └── main.tsx              # Entry point
│
├── build/                    # Built web app (for Capacitor)
│
├── ios/                      # iOS native project
│   └── App/                  # Xcode project
│       ├── App.xcworkspace
│       ├── App/
│       │   ├── ViewController.swift
│       │   └── AppDelegate.swift
│       └── Podfile
│
├── android/                  # Android native project
│   ├── app/                  # Main app module
│   │   ├── src/
│   │   │   ├── main/
│   │   │   │   ├── assets/
│   │   │   │   ├── java/
│   │   │   │   └── AndroidManifest.xml
│   │   │   ├── build.gradle
│   │   │   └── ...
│   │   └── ...
│   ├── build.gradle
│   └── gradle.properties
│
├── capacitor.config.ts       # Capacitor configuration
├── vite.config.ts            # Vite build configuration
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── tailwind.config.js        # TailwindCSS config
│
├── CAPACITOR_SETUP_SUMMARY.md     # Setup overview
├── CAPACITOR_BUILD_GUIDE.md       # Detailed build guide
├── RADIGURU_MOBILE_README.md      # This file
├── build-mobile.sh                # Build helper (Unix/Mac)
└── build-mobile.bat               # Build helper (Windows)
```

---

## 🔄 Development Workflow

### Making Changes

1. **Edit React Code**
   ```bash
   # Make changes in src/
   # Dev server automatically reloads
   npm run dev
   ```

2. **Build and Test on Mobile**
   ```bash
   # Build for mobile
   npm run build
   
   # Sync changes
   npx cap sync
   
   # Open in IDE
   npm run cap:build:android  # or cap:build:ios
   ```

3. **Deploy New Version**
   - Increment version in `capacitor.config.ts`
   - Rebuild APK/IPA
   - Submit to stores

### Using Helper Scripts

**On Mac/Linux:**
```bash
chmod +x build-mobile.sh
./build-mobile.sh
```

**On Windows:**
```bash
build-mobile.bat
```

These scripts guide you through the build process.

---

## 🔧 Customization

### App Name
Edit `capacitor.config.ts`:
```typescript
appName: 'Radiguru'  // Change this
```

### App ID (Package Name)
Edit `capacitor.config.ts`:
```typescript
appId: 'com.radiguru.app'  // Change this
```

### Colors & Branding
Edit `src/styles/globals.css` or `tailwind.config.js`

### Logo
Replace images in:
- `src/assets/` - Web logo
- `ios/App/App/Assets.xcassets/` - iOS logo
- `android/app/src/main/res/mipmap-*/ic_launcher.png` - Android logo

---

## 📊 Build Sizes

Typical app sizes:

| Platform | Debug | Release |
|----------|-------|---------|
| Android  | 80-120 MB | 40-60 MB |
| iOS      | 120-180 MB | 60-100 MB |

Note: These are installation sizes, app size on store is compressed.

---

## 🐛 Troubleshooting

### Android Issues

**Error: "Android SDK not found"**
```bash
# Set environment variable
export ANDROID_HOME=$HOME/Android/Sdk
```

**Error: "Gradle sync failed"**
```bash
cd android
./gradlew clean
./gradlew sync
cd ..
```

**APK won't install**
- Ensure you're using correct device architecture
- For testing: Use `-r` flag to replace: `adb install -r app.apk`

### iOS Issues

**Error: "Pod install failed"**
```bash
cd ios/App
rm -rf Pods Podfile.lock
pod install
cd ../../
```

**Code signing error**
- Xcode: Preferences → Accounts → Manage Certificates
- Ensure certificate is in Keychain
- Check Team ID matches

**Build fails with "Module not found"**
```bash
cd ios/App
pod deintegrate
pod install
cd ../../
npm run cap:sync
```

### Common Issues Both Platforms

**"Build directory missing"**
```bash
npm run build
npx cap sync
```

**"Port 3000 already in use"**
```bash
# Kill process on port 3000
# Windows: netstat -ano | findstr :3000
# Mac: lsof -i :3000
```

**Changes not appearing in app**
```bash
npm run build
npx cap sync
# Then rebuild in Android Studio/Xcode
```

---

## 📚 Additional Resources

- [Capacitor Docs](https://capacitorjs.com/docs)
- [Android Development](https://developer.android.com)
- [Apple Developer](https://developer.apple.com)
- [React Documentation](https://react.dev)
- [TailwindCSS](https://tailwindcss.com)

---

## 🔐 Security Checklist

Before publishing:

- [ ] Remove debug logs
- [ ] Use HTTPS for API calls
- [ ] Secure API keys (use environment variables)
- [ ] Implement proper authentication
- [ ] Test on real devices
- [ ] Enable code obfuscation (Android)
- [ ] Set up proper CORS
- [ ] Implement rate limiting
- [ ] Add crash reporting
- [ ] Test error handling

---

## 📝 Versioning

### Update Version

1. Edit `package.json`:
   ```json
   "version": "1.0.1"
   ```

2. Edit `capacitor.config.ts`:
   ```typescript
   appVersion: "1.0.1"
   ```

3. Android: Edit `android/app/build.gradle`:
   ```gradle
   versionCode 2
   versionName "1.0.1"
   ```

4. iOS: Edit in Xcode:
   - Bundle Version: 2
   - Bundle Version String: 1.0.1

---

## 🚢 Deployment Checklist

### Before Each Release

- [ ] All tests passing
- [ ] Version bumped
- [ ] Screenshots/marketing assets ready
- [ ] Privacy policy updated
- [ ] Release notes prepared
- [ ] Build tested on real devices
- [ ] Sign-in tested
- [ ] Network requests tested offline

### Android Play Store

1. [ ] Create app listing
2. [ ] Upload APK/AAB
3. [ ] Add screenshots
4. [ ] Write description
5. [ ] Set privacy policy
6. [ ] Publish to alpha/beta first
7. [ ] Collect feedback
8. [ ] Promote to production

### Apple App Store

1. [ ] Create app in App Store Connect
2. [ ] Upload IPA via Transporter
3. [ ] Add screenshots
4. [ ] Write app description
5. [ ] Submit for review (24-48 hours)
6. [ ] Monitor reviews and ratings

---

## 📞 Support

For issues with:
- **Capacitor**: See CAPACITOR_BUILD_GUIDE.md
- **Build errors**: Check CAPACITOR_SETUP_SUMMARY.md
- **React code**: Check src/ component structure
- **API errors**: Check utils/api.ts configuration

---

## 📄 License

Radiguram Mobile App - Healthcare Platform

---

## 🎉 You're All Set!

Your Radiguru healthcare app is ready for mobile devices!

**Next Steps:**
1. Build Android APK: `npm run cap:build:android`
2. Build iOS IPA: `npm run cap:build:ios` (Mac only)
3. Test on devices
4. Submit to app stores

Happy coding! 🚀
