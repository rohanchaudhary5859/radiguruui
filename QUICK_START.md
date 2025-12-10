# 🚀 Radiguru Mobile App - Quick Start

## Installation Done ✅

All Capacitor setup is complete! Your React app can now build to iOS and Android.

---

## One-Time Prerequisites

### Android
- Install [Android Studio](https://developer.android.com/studio)
- Install Android SDK API 21+
- Set `ANDROID_HOME` environment variable

### iOS (Mac Only)
- Install [Xcode](https://apps.apple.com/app/xcode/id497799835)
- Run: `sudo gem install cocoapods`

---

## Building Your App

### Quick Build Commands

```bash
# Build web app
npm run build

# Sync with native projects
npx cap sync

# Open Android project
npm run cap:build:android

# Open iOS project (Mac only)
npm run cap:build:ios
```

### Complete Build Flow

```bash
# 1. Make changes in src/
# 2. Build everything
npm run build

# 3. Sync to native
npx cap sync

# 4. Open in IDE
npm run cap:build:android    # or cap:build:ios
```

---

## Building APK (Android)

### In Android Studio:
1. Wait for Gradle sync
2. **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
3. Wait for completion
4. APK location: `android/app/build/outputs/apk/debug/app-debug.apk`

---

## Building IPA (iOS on Mac)

### In Xcode:
1. Select **Generic iOS Device** at top
2. **Product** → **Archive**
3. Wait for completion
4. Click **Distribute App** in Organizer
5. Follow prompts to export .ipa

---

## File Locations

```
📁 Project Root
├── 📁 src/                    ← React code (edit here)
├── 📁 build/                  ← Web build output
├── 📁 ios/                    ← Xcode project
├── 📁 android/                ← Android Studio project
├── 📄 capacitor.config.ts     ← Capacitor config
└── 📄 package.json            ← Dependencies
```

---

## Key Commands

| Command | What it does |
|---------|------------|
| `npm run dev` | Start dev server (web only) |
| `npm run build` | Build for mobile |
| `npx cap sync` | Sync to native projects |
| `npm run cap:build:android` | Open Android Studio |
| `npm run cap:build:ios` | Open Xcode |
| `npm run cap:run:android` | Run on emulator |
| `npm run cap:run:ios` | Run on simulator |

---

## Workflow Cheat Sheet

### After editing code:
```bash
npm run build && npx cap sync
```

### Before building:
```bash
# Check everything is clean
rm -rf build/ node_modules/
npm install
npm run build
npx cap sync
```

### Update native projects:
```bash
npm run build
npx cap sync
npm run cap:build:android   # or ios
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Pod install failed" | `cd ios/App && pod install && cd ../..` |
| "Gradle sync failed" | `cd android && ./gradlew clean && cd ..` |
| Build not updating | `rm -rf build && npm run build && npx cap sync` |
| Android SDK not found | Set `ANDROID_HOME` environment variable |
| Port 3000 in use | Stop other processes or use different port |

---

## Testing

### Android
```bash
# Install on device
adb install -r android/app/build/outputs/apk/debug/app-debug.apk

# View logs
adb logcat | grep -i radiguru
```

### iOS
```bash
# Open simulator
open -a Simulator

# Run app
npm run cap:run:ios
```

---

## Documentation

- **Full Guide:** `RADIGURU_MOBILE_README.md`
- **Build Details:** `CAPACITOR_BUILD_GUIDE.md`
- **Setup Info:** `CAPACITOR_SETUP_SUMMARY.md`

---

## App Store Distribution

### Android Google Play:
1. Build release APK
2. Create developer account ($25)
3. Create app listing
4. Upload APK
5. Fill metadata
6. Submit for review

### iOS App Store:
1. Build release IPA
2. Create Apple Developer account ($99/year)
3. Create app in App Store Connect
4. Upload IPA via Transporter
5. Fill screenshots & description
6. Submit for review (24-48 hrs)

---

## Key Facts

✅ Single codebase for Android and iOS
✅ Works as web app too
✅ Live reload during development
✅ Use Capacitor plugins for native features
✅ Full access to native APIs

---

## Next Steps

1. ✅ Install Android Studio (Android) or Xcode (iOS)
2. 🔨 Build: `npm run build && npx cap sync`
3. 🚀 Open IDE: `npm run cap:build:android` (or ios)
4. 📱 Test on device
5. 🎉 Publish to stores

---

## Resources

- [Capacitor Docs](https://capacitorjs.com/docs)
- [Android Dev](https://developer.android.com)
- [iOS Dev](https://developer.apple.com)

**Built with:** React + Vite + TailwindCSS + Capacitor

Happy Building! 🎯
