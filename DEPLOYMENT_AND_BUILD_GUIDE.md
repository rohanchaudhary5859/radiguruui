# Medigram - Complete Deployment & Mobile Build Guide

## 📋 Table of Contents
- [System Requirements](#system-requirements)
- [Part 1: Backend Setup](#part-1-backend-setup)
- [Part 2: Frontend Configuration](#part-2-frontend-configuration)
- [Part 3: Building Mobile Apps](#part-3-building-mobile-apps)
- [Part 4: Deployment](#part-4-deployment)
- [Troubleshooting](#troubleshooting)

---

## System Requirements

### For All Developers
- **Node.js** 16+ and npm
- **Git** for version control
- Code editor (VS Code recommended)

### For Android Development
- **Android Studio** 2021.3 or later
- **Android SDK** API 21+ (Android 5+)
- **Java Development Kit (JDK)** 11+
- **2-4 GB** free disk space

### For iOS Development (macOS only)
- **macOS** 11.0 or later
- **Xcode** 13+ with Command Line Tools
- **CocoaPods**: `sudo gem install cocoapods`
- **4-8 GB** free disk space

---

## Part 1: Backend Setup

### 1.1 Local Development Backend

The backend is a Node.js/Express server that provides all API endpoints for the app.

#### Install Backend Dependencies

```bash
# Copy the server package.json
cp server-package.json server_node_modules/package.json

# Navigate to server directory and install
cd server_node_modules
npm install

# Or install in the root and run from there
npm install --prefix .
```

#### Configure Environment Variables

```bash
# Copy the example env file
cp server.env.example .env

# Edit .env with your settings
nano .env  # or use your editor
```

Edit `.env`:
```
NODE_ENV=development
PORT=3001
JWT_SECRET=your-super-secret-key-change-this-123456
CORS_ORIGIN=http://localhost:3000,http://localhost:5173,http://localhost:3001
```

#### Start Backend Server

```bash
# From root directory
node server.js

# Or with npm
npm start --prefix .

# Or for development with auto-reload
npm install -g nodemon
nodemon server.js
```

You should see:
```
✓ Medigram Backend Server running on port 3001
✓ API URL: http://localhost:3001
✓ Environment: development
```

Test the backend:
```bash
curl http://localhost:3001/api/health
# Response: {"status":"ok","message":"Server is running"}
```

### 1.2 Update Frontend API URL

The frontend needs to know where the backend is. Update the environment variable:

```bash
# Create .env file in root (if not exists)
cp .env.example .env
```

Edit `.env`:
```
VITE_API_URL=http://localhost:3001/api
```

For production, this would be:
```
VITE_API_URL=https://your-backend-domain.com/api
```

---

## Part 2: Frontend Configuration

### 2.1 Install Frontend Dependencies

```bash
npm install
```

### 2.2 Verify Supabase Configuration

The app uses Supabase for optional OAuth and other features. Your credentials are already configured in `src/utils/supabase/info.tsx`:

```typescript
export const projectId = "wtavkcdylwyotvfznyas"
export const publicAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### 2.3 Build for Web (Testing)

```bash
npm run build
```

This creates a `build/` directory with optimized web app ready for Capacitor.

### 2.4 Test Web App Locally

```bash
npm run dev
```

Open http://localhost:5173 in your browser. The dev server will reload on code changes.

---

## Part 3: Building Mobile Apps

### 3.1 Prerequisites Setup

Complete these steps once per development machine:

#### Android Setup

**macOS/Linux:**
```bash
# Set up Android SDK path
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools

# Add to ~/.bash_profile or ~/.zshrc for permanent setup
echo 'export ANDROID_HOME=$HOME/Android/Sdk' >> ~/.bash_profile
echo 'export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools' >> ~/.bash_profile
source ~/.bash_profile
```

**Windows (Command Prompt):**
```cmd
set ANDROID_HOME=%USERPROFILE%\AppData\Local\Android\Sdk
set PATH=%PATH%;%ANDROID_HOME%\tools;%ANDROID_HOME%\platform-tools
```

To make it permanent on Windows, use System Environment Variables.

#### iOS Setup (macOS only)

```bash
# Install CocoaPods
sudo gem install cocoapods

# Verify Xcode command line tools
xcode-select --install
```

### 3.2 Build and Sync with Native Projects

Every time you change the React code, follow this flow:

```bash
# 1. Build the web app
npm run build

# 2. Sync changes to native projects
npx cap sync

# 3. Open in IDE for final build
npm run cap:build:ios      # for iOS (Mac only)
# OR
npm run cap:build:android  # for Android
```

### 3.3 Building Android APK

#### Step 1: Prepare

```bash
npm run build
npx cap sync
npm run cap:build:android
```

This opens Android Studio with your project.

#### Step 2: Build Debug APK (for testing)

In Android Studio:
1. Wait for Gradle sync to complete
2. Go to **Build** menu → **Build Bundle(s) / APK(s)** → **Build APK(s)**
3. Wait for the build to finish
4. You'll see a notification with the APK path

**Output location:**
```
android/app/build/outputs/apk/debug/app-debug.apk
```

**APK size:** ~80-120 MB (debug), ~40-60 MB (release)

#### Step 3: Test on Device/Emulator

```bash
# Connect Android device via USB (enable USB debugging in settings)
# OR use Android Emulator from Android Studio

# Install app
adb install -r android/app/build/outputs/apk/debug/app-debug.apk

# View logs
adb logcat | grep -i medigram
```

#### Step 4: Build Release APK (for distribution)

In Android Studio:
1. Click **Build** → **Generate Signed Bundle / APK**
2. Choose **APK**
3. Create or select keystore:
   - Click "Create new..." if first time
   - **Store location:** `./release.keystore`
   - **Password:** Create a strong password
   - **Key alias:** `medigram_release`
   - **Key password:** Same password
   - **Validity:** 25+ years
   - **Certificate details:** Fill in your info
4. Select **Release** build variant
5. Choose both **V1** and **V2** signature versions
6. Click **Finish**

**Output location:**
```
android/app/release/app-release.apk
```

**Next steps:**
- Upload to Google Play Store
- Or distribute directly to users
- Or send for beta testing

### 3.4 Building iOS IPA (macOS only)

#### Step 1: Prepare

```bash
npm run build
npx cap sync
npm run cap:build:ios
```

This opens Xcode with your iOS project.

#### Step 2: Configure Signing

In Xcode:
1. Click **App** in project navigator (left side)
2. Under **Targets**, select **App**
3. Go to **Signing & Capabilities** tab
4. Under **Team**, select your Apple Developer account
5. Xcode will automatically manage provisioning

#### Step 3: Build Archive

1. At the top of Xcode, select **Generic iOS Device**
2. Click **Product** menu → **Archive**
3. Wait for build to complete
4. Organizer window opens automatically

#### Step 4: Export IPA

In the Organizer window:
1. Select your archive
2. Click **Distribute App**
3. Choose distribution method:
   - **Ad Hoc** - For testing on specific devices
   - **App Store** - For App Store distribution
   - **Enterprise** - For enterprise distribution
4. Click **Next**
5. Configure signing (auto-manage is recommended)
6. Click **Next** → **Next**
7. Choose save location
8. Click **Export**

**Output:** `App.ipa` file (~60-150 MB)

---

## Part 4: Deployment

### 4.1 Deploy Backend Server

Choose one of these platforms:

#### Option A: Deploy to Render.com (Recommended)

1. Push your code to GitHub
2. Go to https://render.com
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Name:** `medigram-backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Environment variables:**
     ```
     NODE_ENV=production
     PORT=3001
     JWT_SECRET=your-super-secret-key-12345-change-this
     ```
6. Click "Deploy"
7. Get your backend URL (e.g., `https://medigram-backend.onrender.com`)

#### Option B: Deploy to Railway.app

1. Go to https://railway.app
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Add environment variables in project settings
5. Deploy

#### Option C: Deploy to Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
heroku create medigram-backend

# Set environment variables
heroku config:set JWT_SECRET=your-secret-key
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

### 4.2 Update Frontend for Production

Update `.env` with your backend URL:

```bash
VITE_API_URL=https://medigram-backend.onrender.com/api
```

Rebuild:
```bash
npm run build
npx cap sync
```

### 4.3 Deploy Frontend

#### Deploy Web Version

**Option A: Netlify**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=build
```

**Option B: Vercel**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

**Option C: GitHub Pages**
1. Enable GitHub Pages in repository settings
2. Set build folder to `/build`

#### Submit to App Stores

**Google Play Store:**
1. Create developer account ($25)
2. Create app listing
3. Upload APK file
4. Add screenshots and description
5. Submit for review (24-48 hours)

**Apple App Store:**
1. Create Apple Developer account ($99/year)
2. Create app in App Store Connect
3. Upload IPA via Transporter app
4. Add screenshots and description
5. Submit for review (24-48 hours)

---

## Troubleshooting

### Backend Issues

**"Port 3001 already in use"**
```bash
# Find process on port 3001
lsof -i :3001  # macOS/Linux
netstat -ano | findstr :3001  # Windows

# Kill process
kill -9 <PID>
# OR use different port: PORT=3002 node server.js
```

**"JWT_SECRET not found"**
```bash
# Make sure .env file exists and has JWT_SECRET
cat .env | grep JWT_SECRET

# If missing, add it
echo "JWT_SECRET=your-secret-key-123456" >> .env
```

**Database/Storage errors**
- Backend uses in-memory storage (data resets when server restarts)
- For production, replace with real database (PostgreSQL, MongoDB, etc.)

### Android Issues

**"Android SDK not found"**
```bash
# Verify ANDROID_HOME is set
echo $ANDROID_HOME

# Set it if not
export ANDROID_HOME=$HOME/Android/Sdk
```

**"Gradle sync failed"**
```bash
cd android
./gradlew clean
./gradlew sync
cd ..
npm run cap:sync
```

**"APK won't install"**
```bash
# Make sure device is connected
adb devices

# Use -r flag to replace
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

### iOS Issues

**"Pod install failed"**
```bash
cd ios/App
rm -rf Pods Podfile.lock
pod install
cd ../../
npm run cap:sync
```

**"Code signing error"**
1. Open Xcode Preferences → Accounts
2. Click "Manage Certificates"
3. Make sure your Apple ID certificate is listed
4. Check that Team ID matches certificate

**"Module not found"**
```bash
cd ios/App
pod deintegrate
pod install
cd ../../
npm run cap:sync
npm run cap:build:ios
```

### Frontend/Web Issues

**"Build larger than 500kB"**
- This is a warning, not an error
- App will still work fine
- Consider code splitting for better performance

**"CORS errors"**
- Make sure backend CORS_ORIGIN includes your domain
- For local dev: `http://localhost:3000,http://localhost:5173`
- For production: Your actual domain

**"API calls return 401 Unauthorized"**
- JWT token expired or invalid
- Clear localStorage: `localStorage.clear()`
- Sign in again

---

## Complete Workflow Summary

### Development
```bash
# Terminal 1 - Start backend
node server.js

# Terminal 2 - Start frontend dev server
npm run dev

# Visit http://localhost:5173
```

### Building for Mobile
```bash
# 1. Update code in src/
# 2. Build web app
npm run build

# 3. Sync to native
npx cap sync

# 4. Open IDE
npm run cap:build:ios      # or cap:build:android
```

### Deploying
```bash
# 1. Deploy backend (Render, Railway, Heroku, etc.)
# 2. Update VITE_API_URL in .env
# 3. Rebuild and sync
npm run build && npx cap sync

# 4. Build APK/IPA in Studio/Xcode
# 5. Upload to stores
```

---

## Key Files

| File | Purpose |
|------|---------|
| `server.js` | Backend API server |
| `src/utils/api.ts` | Frontend API client |
| `capacitor.config.ts` | Mobile app config |
| `vite.config.ts` | Web build config |
| `package.json` | Frontend dependencies |
| `server-package.json` | Backend dependencies |
| `.env` | Frontend configuration |
| `server.env.example` | Backend configuration template |

---

## Support

For issues:
1. Check Troubleshooting section above
2. Review logs: `npm run dev` for frontend, `node server.js` for backend
3. Check GitHub issues: https://github.com/yourusername/medigram
4. Contact support: support@medigram.com

---

## Security Checklist

Before deploying to production:

- [ ] Change `JWT_SECRET` to a strong, random value
- [ ] Set `NODE_ENV=production` on backend
- [ ] Update `CORS_ORIGIN` to only allow your domain
- [ ] Remove debug logs
- [ ] Enable HTTPS (production backend)
- [ ] Set up database for persistence
- [ ] Configure email service for password reset
- [ ] Enable rate limiting
- [ ] Set up error monitoring (Sentry, etc.)
- [ ] Implement input validation
- [ ] Test on real devices before app store upload

---

## Next Steps

1. ✅ Backend setup
2. ✅ Frontend configuration
3. ✅ Build mobile apps
4. → Deploy to app stores
5. → Monitor and update

Happy building! 🚀
