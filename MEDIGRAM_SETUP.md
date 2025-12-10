# 🏥 Medigram - Complete Setup & Build Guide

Welcome to Medigram! This is a complete healthcare social network application with a React frontend and Node.js backend, built for iOS and Android with Capacitor.

## 📚 Quick Navigation

- **Just want to run it locally?** → [Quick Start](#quick-start)
- **Need detailed build instructions?** → [Building Mobile Apps](#building-mobile-apps)
- **Want to deploy to production?** → [Deployment Guide](./DEPLOYMENT_AND_BUILD_GUIDE.md)
- **Having issues?** → [Troubleshooting](#troubleshooting)

---

## 🎯 What's Included

✅ **Complete Backend API Server** - Express.js backend with all endpoints
✅ **React Frontend** - Modern responsive UI for web and mobile
✅ **iOS & Android Support** - Built with Capacitor for native mobile apps
✅ **Authentication** - User signup/login with JWT tokens
✅ **Social Features** - Posts, reels, stories, likes, comments, messaging
✅ **Notifications** - Real-time notifications for interactions
✅ **Deployable** - Ready to deploy backend and mobile apps

---

## 🚀 Quick Start (5 minutes)

### Prerequisites
- **Node.js** 16+ ([Download](https://nodejs.org))
- **npm** (comes with Node)

### Step 1: Clone & Setup

```bash
# Install dependencies
npm install
```

### Step 2: Start Backend Server

```bash
# In a terminal, start the backend
node server.js
```

You'll see:
```
✓ Medigram Backend Server running on port 3001
✓ API URL: http://localhost:3001
```

### Step 3: Start Frontend (in another terminal)

```bash
# Start the web app
npm run dev
```

Open http://localhost:5173 in your browser!

### Step 4: Test the App

1. Sign up with a test email/password
2. Create a post with an image URL
3. Like/save/comment on posts
4. Check notifications
5. Try messaging

That's it! You have a fully working Medigram app running locally! 🎉

---

## 📱 Building Mobile Apps

### Choose Your Platform

#### Android (Windows/Mac/Linux)
```bash
chmod +x build-android.sh  # macOS/Linux
# OR just use build-android.bat on Windows
./build-android.sh
```

#### iOS (macOS only)
```bash
chmod +x build-ios.sh
./build-ios.sh
```

### Detailed Instructions

For step-by-step instructions including:
- Installing Android SDK / Xcode
- Building debug APKs
- Building release APKs/IPAs
- Testing on devices
- Uploading to app stores

See [DEPLOYMENT_AND_BUILD_GUIDE.md](./DEPLOYMENT_AND_BUILD_GUIDE.md)

---

## 📂 Project Structure

```
medigram/
├── src/                          # React source code
│   ├── components/              # React components
│   │   ├── screens/            # Page screens
│   │   └── ui/                 # UI components
│   ├── contexts/               # React context (state management)
│   ├── utils/                  # Utility functions
│   │   ├── api.ts             # Frontend API client
│   │   └── supabase/          # Supabase config
│   ├── styles/                # CSS styles
│   ├── App.tsx                # Main app component
│   └── main.tsx               # Entry point
│
├── server.js                    # Backend API server
├── server-package.json          # Backend dependencies
├── package.json                 # Frontend dependencies
├── capacitor.config.ts          # Mobile app config
├── vite.config.ts              # Web build config
│
├── ios/                         # iOS native project (created after first build)
├── android/                     # Android native project (created after first build)
│
├── DEPLOYMENT_AND_BUILD_GUIDE.md  # Detailed build guide
├── MEDIGRAM_SETUP.md              # This file
└── build-*.sh / build-*.bat        # Quick build scripts
```

---

## 🔧 Available Commands

### Frontend (React)

```bash
npm run dev              # Start dev server (http://localhost:5173)
npm run build            # Build for production
npm run cap:sync         # Sync with Capacitor
npm run cap:build:ios    # Open iOS project in Xcode
npm run cap:build:android# Open Android project in Android Studio
npm run cap:run:ios      # Run on iOS simulator
npm run cap:run:android  # Run on Android emulator
```

### Backend (Node.js)

```bash
node server.js           # Start backend on port 3001
# or with dev dependencies installed:
npx nodemon server.js    # Auto-restart on code changes
```

---

## 🛠️ Configuration

### Backend Configuration (server.js)

Environment variables:
```bash
NODE_ENV=development     # development or production
PORT=3001               # Server port
JWT_SECRET=secret123    # Change this in production!
CORS_ORIGIN=http://localhost:3000,http://localhost:5173
```

### Frontend Configuration (.env)

```bash
VITE_API_URL=http://localhost:3001/api
```

For production, point to your deployed backend:
```bash
VITE_API_URL=https://your-backend-domain.com/api
```

---

## 📲 Deployment

### Backend Deployment

Choose one platform and deploy:

- **Render.com** (Recommended) - Free tier available
- **Railway.app** - Easy GitHub integration  
- **Heroku** - Classic hosting
- **AWS / DigitalOcean** - Self-managed

### Mobile App Deployment

**Google Play Store** (Android):
1. Build release APK
2. Create Play Store account ($25)
3. Upload APK and app metadata
4. Submit for review (24-48 hours)

**Apple App Store** (iOS):
1. Build release IPA
2. Create Apple Developer account ($99/year)
3. Use Transporter app to upload IPA
4. Submit for review (24-48 hours)

See [DEPLOYMENT_AND_BUILD_GUIDE.md](./DEPLOYMENT_AND_BUILD_GUIDE.md) for detailed steps.

---

## 🔐 Security

### Before Going to Production

- [ ] Change `JWT_SECRET` to a strong, random value
- [ ] Set `NODE_ENV=production` on backend
- [ ] Update `CORS_ORIGIN` to your domain only
- [ ] Remove all console.log debug statements
- [ ] Use HTTPS on production backend
- [ ] Set up a real database (PostgreSQL, MongoDB, etc.)
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Set up error monitoring (Sentry, etc.)
- [ ] Enable logging/auditing

---

## 🐛 Troubleshooting

### "Cannot connect to backend"

```bash
# Check backend is running
curl http://localhost:3001/api/health

# Response should be:
# {"status":"ok","message":"Server is running"}

# If not running, start it:
node server.js
```

### "npm install fails"

```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### "Port 3001 already in use" (Backend)

```bash
# Use different port
PORT=3002 node server.js

# Or kill the process on port 3001:
lsof -i :3001       # Find process ID
kill -9 <PID>       # Kill it
```

### "Port 5173 already in use" (Frontend)

```bash
# Use different port
npm run dev -- --port 5174
```

### "Build failed" (Mobile)

```bash
# Clean and rebuild
npm run build
npx cap sync
npm run cap:build:android  # or cap:build:ios
```

### Android SDK errors

```bash
# Make sure ANDROID_HOME is set:
export ANDROID_HOME=$HOME/Android/Sdk
echo $ANDROID_HOME  # Verify it's set

# Add to ~/.bashrc or ~/.zshrc to make permanent
```

### iOS CocoaPods errors

```bash
cd ios/App
rm -rf Pods Podfile.lock
pod install
cd ../../
npm run cap:sync
npm run cap:build:ios
```

---

## 📚 API Documentation

The backend provides these main API endpoints:

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/signin` - Login

### Users
- `GET /api/users/me` - Get current user profile
- `GET /api/users/:userId` - Get user by ID
- `PUT /api/users/me` - Update profile
- `POST /api/users/:userId/follow` - Follow/unfollow user

### Posts
- `POST /api/posts` - Create post
- `GET /api/posts/feed` - Get feed
- `GET /api/posts/reels` - Get reels
- `POST /api/posts/:postId/like` - Like post
- `POST /api/posts/:postId/save` - Save post
- `POST /api/posts/:postId/comment` - Comment on post

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:notifId/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read

### Messaging
- `POST /api/messages` - Send message
- `GET /api/messages/conversations` - Get conversations
- `GET /api/messages/conversations/:convId` - Get messages

### Search
- `GET /api/search` - Search everything
- `GET /api/search/users` - Search users
- `GET /api/search/trending` - Get trending tags

Full API documentation is in [src/API_DOCUMENTATION.md](./src/API_DOCUMENTATION.md)

---

## 🎨 Customization

### Change App Name

Edit `capacitor.config.ts`:
```typescript
appName: 'Your App Name'
```

### Change App ID (Package Name)

Edit `capacitor.config.ts`:
```typescript
appId: 'com.yourcompany.appname'
```

### Change Colors & Branding

Edit `src/styles/globals.css` or `tailwind.config.js`

### Add Custom Features

The architecture makes it easy to add:
- Real-time database (PostgreSQL, MongoDB, Firebase)
- File storage (AWS S3, Google Cloud Storage)
- Email service (SendGrid, Mailgun)
- Push notifications
- Analytics
- And more!

---

## 📞 Support & Help

- **Build Issues?** Check Troubleshooting section
- **API Questions?** See API Documentation
- **Deployment Help?** See DEPLOYMENT_AND_BUILD_GUIDE.md
- **Code Questions?** Check component files and comments

---

## 📋 Development Checklist

### Initial Setup
- [ ] Clone repository
- [ ] Run `npm install`
- [ ] Start backend server (`node server.js`)
- [ ] Start frontend (`npm run dev`)
- [ ] Test web app in browser

### Before First Mobile Build
- [ ] Android: Install Android Studio + SDK (or iOS: Install Xcode)
- [ ] Test web app is working
- [ ] Backend server is running on correct port
- [ ] Update `VITE_API_URL` in `.env` if needed

### Mobile Build
- [ ] Run `npm run build`
- [ ] Run `npx cap sync`
- [ ] Run `npm run cap:build:android` (or cap:build:ios)
- [ ] Build APK/IPA in Android Studio / Xcode
- [ ] Test on device
- [ ] Sign app for release
- [ ] Upload to store

### Before Production
- [ ] Test all features on real devices
- [ ] Deploy backend
- [ ] Update `VITE_API_URL` to production URL
- [ ] Build production APK/IPA
- [ ] Create app store listings
- [ ] Add privacy policy and terms
- [ ] Submit to stores

---

## 🚀 Next Steps

1. ✅ Run `npm install` and `node server.js` + `npm run dev`
2. ✅ Test the web app locally
3. ✅ Read [DEPLOYMENT_AND_BUILD_GUIDE.md](./DEPLOYMENT_AND_BUILD_GUIDE.md)
4. → Build Android/iOS app
5. → Deploy backend
6. → Submit to app stores

---

## 📄 License

Medigram - Healthcare Social Network
Licensed under MIT License

---

## 👥 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 🎉 You're All Set!

You now have:
- ✅ A working Medigram web app
- ✅ A complete backend API
- ✅ Everything needed to build iOS & Android apps
- ✅ Deployment instructions

**Happy building!** 🚀

Questions? Issues? Suggestions? Feel free to reach out!

---

## 📊 Project Stats

- **Frontend:** React 18.3.1 + Vite 6.3.5 + TailwindCSS
- **Backend:** Node.js + Express
- **Mobile:** Capacitor 7.4.4
- **Authentication:** JWT tokens
- **Database:** In-memory (production: PostgreSQL recommended)
- **UI Components:** Radix UI + custom components
- **Animations:** Framer Motion

---

**Built with ❤️ for the healthcare community**
