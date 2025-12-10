# ⚡ Medigram - Quick Reference Card

## 🚀 Get Started in 5 Minutes

```bash
# 1. Install
npm install

# 2. Terminal 1: Backend (port 3001)
node server.js

# 3. Terminal 2: Frontend (port 5173)
npm run dev

# 4. Open http://localhost:5173
```

---

## 📱 Build Mobile Apps

```bash
# Android
./build-android.sh           # macOS/Linux
# OR
build-android.bat            # Windows

# iOS (Mac only)
./build-ios.sh
```

---

## 🔗 Important Links

| Resource | Link |
|----------|------|
| Setup Guide | [MEDIGRAM_SETUP.md](./MEDIGRAM_SETUP.md) |
| Build Guide | [DEPLOYMENT_AND_BUILD_GUIDE.md](./DEPLOYMENT_AND_BUILD_GUIDE.md) |
| Downloads | [BUILD_ARTIFACTS.md](./BUILD_ARTIFACTS.md) |
| API Docs | [src/API_DOCUMENTATION.md](./src/API_DOCUMENTATION.md) |
| Summary | [COMPLETION_SUMMARY.md](./COMPLETION_SUMMARY.md) |

---

## ⚙️ Configuration

### Frontend (.env)
```env
VITE_API_URL=http://localhost:3001/api
```

### Backend (.env)
```env
NODE_ENV=development
PORT=3001
JWT_SECRET=change-this-in-production
CORS_ORIGIN=http://localhost:3000,http://localhost:5173
```

---

## 🛠️ All Commands

```bash
# Frontend
npm run dev              # Dev server
npm run build            # Production build
npm run cap:sync         # Sync with mobile
npm run cap:build:ios    # Open iOS
npm run cap:build:android# Open Android

# Backend
node server.js           # Start API

# Mobile
./build-android.sh       # Android build
./build-ios.sh          # iOS build
```

---

## 📊 Ports

| Service | Port | URL |
|---------|------|-----|
| Backend | 3001 | http://localhost:3001 |
| Frontend Dev | 5173 | http://localhost:5173 |
| Android Debug | N/A | Via Android Studio |
| iOS Debug | N/A | Via Xcode |

---

## 🎯 API Endpoints

### Auth
```
POST   /api/auth/signup
POST   /api/auth/signin
```

### Posts
```
POST   /api/posts
GET    /api/posts/feed
POST   /api/posts/:id/like
POST   /api/posts/:id/comment
```

### Users
```
GET    /api/users/me
PUT    /api/users/me
POST   /api/users/:id/follow
```

### Messages
```
POST   /api/messages
GET    /api/messages/conversations
```

### Notifications
```
GET    /api/notifications
PUT    /api/notifications/:id/read
```

---

## 📋 Folder Structure

```
src/
├── components/screens/    # Page screens
├── components/ui/        # UI components
├── contexts/             # State management
├── utils/api.ts         # API client
└── styles/              # CSS

server.js                # Backend
package.json            # Frontend deps
server-package.json     # Backend deps
capacitor.config.ts     # Mobile config
```

---

## 🔐 Security Checklist

Before production:
- [ ] Change JWT_SECRET
- [ ] Set NODE_ENV=production
- [ ] Update CORS_ORIGIN
- [ ] Use HTTPS
- [ ] Deploy real database
- [ ] Remove debug logs

---

## 🐛 Common Issues

### Port Already In Use
```bash
# Find process
lsof -i :3001  # macOS/Linux
netstat -ano | findstr :3001  # Windows

# Kill it
kill -9 <PID>

# Or use different port
PORT=3002 node server.js
```

### Backend Won't Connect
```bash
# Check it's running
curl http://localhost:3001/api/health

# Verify .env has VITE_API_URL
cat .env
```

### Build Fails
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📱 Where to Find Built Apps

### Android APK
```
android/app/build/outputs/apk/debug/app-debug.apk
```

### iOS IPA
```
[Your chosen location]/App.ipa
```

### Web Build
```
build/
```

---

## 📖 Key Files

| File | What |
|------|------|
| server.js | Backend code |
| src/App.tsx | Frontend entry |
| src/utils/api.ts | API client |
| capacitor.config.ts | Mobile config |
| package.json | Dependencies |

---

## 🚀 Deploy Backend

```bash
# 1. Push to GitHub
git push origin main

# 2. Deploy to Render.com
# Connect GitHub repo → Deploy

# 3. Get URL (e.g., https://medigram.onrender.com)

# 4. Update frontend .env
VITE_API_URL=https://medigram.onrender.com/api

# 5. Rebuild and deploy
npm run build
npx cap sync
```

---

## 📲 Submit to App Stores

### Google Play (Android)
1. Build release APK
2. Create developer account ($25)
3. Upload APK
4. Submit for review

### Apple App Store (iOS)
1. Build release IPA
2. Create developer account ($99/year)
3. Upload via Transporter
4. Submit for review

---

## 📞 Get Help

1. **Setup issues?** → [MEDIGRAM_SETUP.md](./MEDIGRAM_SETUP.md)
2. **Build problems?** → [DEPLOYMENT_AND_BUILD_GUIDE.md](./DEPLOYMENT_AND_BUILD_GUIDE.md)
3. **API questions?** → [src/API_DOCUMENTATION.md](./src/API_DOCUMENTATION.md)
4. **Distribution?** → [BUILD_ARTIFACTS.md](./BUILD_ARTIFACTS.md)

---

## ✅ Verify Everything Works

```bash
# Terminal 1
node server.js
# Should show: "✓ Medigram Backend Server running on port 3001"

# Terminal 2
npm run dev
# Should open http://localhost:5173

# In browser
# Sign up → Create post → Like → Check notifications ✅
```

---

## 🎉 You're Ready!

Backend: ✅
Frontend: ✅
Mobile builds: ✅
Documentation: ✅
Deployment guide: ✅

**Time to build the next big thing!** 🚀

---

**Bookmark this for quick reference!**
