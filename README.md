# 🏥 Medigram - Healthcare Social Network

A complete healthcare social network application with React frontend, Node.js backend, and native iOS/Android apps built with Capacitor.

## ✨ Features

✅ **Complete Backend API** - Full-featured Express.js server  
✅ **React Frontend** - Modern responsive web app  
✅ **Native Mobile Apps** - iOS and Android via Capacitor  
✅ **Social Features** - Posts, reels, stories, messaging  
✅ **Real-time Notifications** - Like, comment, follow alerts  
✅ **User Authentication** - JWT-based secure auth  
✅ **Search & Discovery** - Find doctors and content  
✅ **Direct Messaging** - Private doctor-to-doctor chat  

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Backend Server

```bash
# Terminal 1: Backend (port 3001)
node server.js
```

You should see:
```
✓ Medigram Backend Server running on port 3001
✓ API URL: http://localhost:3001
```

### 3. Start Frontend

```bash
# Terminal 2: Frontend (port 5173)
npm run dev
```

Open **http://localhost:5173** in your browser!

### 4. Test the App

- Sign up with email/password
- Create a post with image URL
- Like, save, comment on posts
- Test messaging
- Check notifications

✅ **Done!** Full app running locally!

## 📱 Build Mobile Apps

### Android (Windows/Mac/Linux)
```bash
chmod +x build-android.sh
./build-android.sh
# Or on Windows: build-android.bat
```

### iOS (macOS only)
```bash
chmod +x build-ios.sh
./build-ios.sh
```

## 📚 Complete Guides

| Document | What |
|----------|------|
| **[MEDIGRAM_SETUP.md](./MEDIGRAM_SETUP.md)** | Setup, configuration, quick reference |
| **[DEPLOYMENT_AND_BUILD_GUIDE.md](./DEPLOYMENT_AND_BUILD_GUIDE.md)** | Detailed build, deploy, troubleshooting |
| **[BUILD_ARTIFACTS.md](./BUILD_ARTIFACTS.md)** | APK/IPA download & distribution |
| **[src/API_DOCUMENTATION.md](./src/API_DOCUMENTATION.md)** | API endpoints reference |

## 📁 Project Structure

```
medigram/
├── src/                          # React frontend
│   ├── components/              # React components
│   ├── contexts/AppContext.tsx  # State management
│   ├── utils/api.ts            # API client
│   ├── styles/globals.css      # Styles
│   └── App.tsx                 # Main app
│
├── server.js                     # Backend API (Express)
├── capacitor.config.ts          # Mobile configuration
├── package.json                 # Frontend deps
├── server-package.json          # Backend deps
│
├── build-android.sh/bat          # Android build helper
├── build-ios.sh                  # iOS build helper
│
└── DEPLOYMENT_AND_BUILD_GUIDE.md # Detailed guide
```

## 🛠️ Commands

```bash
# Frontend
npm run dev              # Start dev server (localhost:5173)
npm run build            # Production build
npm run cap:sync         # Sync with Capacitor
npm run cap:build:ios    # Open iOS in Xcode
npm run cap:build:android# Open Android in Android Studio

# Backend
node server.js           # Start API on port 3001

# Mobile
./build-android.sh       # Quick Android build
./build-ios.sh          # Quick iOS build (Mac)
```

## 🔧 Configuration

### Backend Environment

Create `.env`:
```env
NODE_ENV=development
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
CORS_ORIGIN=http://localhost:3000,http://localhost:5173
```

### Frontend Environment

Create `.env`:
```env
VITE_API_URL=http://localhost:3001/api
```

For production, use your deployed backend URL.

## 📦 Backend Features

- ✅ User authentication (signup/login/logout)
- ✅ Create posts & reels
- ✅ Like, comment, save posts
- ✅ Follow/unfollow users
- ✅ Stories (24-hour expiry)
- ✅ Direct messaging
- ✅ Notifications
- ✅ Search users & posts
- ✅ Trending hashtags

## 🌐 Deployment

### Deploy Backend

Choose a platform:
- **Render.com** - Easiest, free tier
- **Railway.app** - GitHub integration
- **Heroku** - Popular choice
- **AWS/DigitalOcean** - Self-managed

### Deploy Frontend

- **Netlify:** `netlify deploy --prod --dir=build`
- **Vercel:** `vercel --prod`
- **GitHub Pages:** Enable in settings

### Submit to App Stores

**Google Play Store:**
1. Build release APK
2. Create account ($25)
3. Upload APK & metadata
4. Review: 24-48 hours

**Apple App Store:**
1. Build release IPA
2. Create account ($99/year)
3. Upload via Transporter
4. Review: 24-48 hours

See [DEPLOYMENT_AND_BUILD_GUIDE.md](./DEPLOYMENT_AND_BUILD_GUIDE.md) for detailed instructions.

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check if port 3001 is in use
lsof -i :3001  # macOS/Linux
netstat -ano | findstr :3001  # Windows

# Kill process or use different port
PORT=3002 node server.js
```

### Frontend build fails
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Android/iOS build issues
```bash
npm run build
npx cap sync
npm run cap:build:android  # or cap:build:ios
```

See [DEPLOYMENT_AND_BUILD_GUIDE.md](./DEPLOYMENT_AND_BUILD_GUIDE.md#troubleshooting) for more.

## 📊 Tech Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | React 18.3, Vite 6.3, TailwindCSS |
| **Backend** | Node.js, Express |
| **Mobile** | Capacitor 7.4.4 |
| **UI** | Radix UI, Lucide Icons |
| **Forms** | React Hook Form |
| **Animations** | Framer Motion |
| **Auth** | JWT Tokens |
| **Database** | In-memory (replace with PostgreSQL/MongoDB for production) |

## 🔐 Security Checklist

Before production:
- [ ] Change `JWT_SECRET` to random value
- [ ] Set `NODE_ENV=production`
- [ ] Update `CORS_ORIGIN` to your domain
- [ ] Enable HTTPS on backend
- [ ] Remove debug console.logs
- [ ] Implement input validation
- [ ] Set up real database
- [ ] Enable rate limiting
- [ ] Configure CORS properly
- [ ] Add error monitoring (Sentry)

## 📖 API Documentation

Main endpoints:
```
POST   /api/auth/signup              - Register new user
POST   /api/auth/signin              - Login user
GET    /api/users/me                 - Get current user
POST   /api/posts                    - Create post
POST   /api/posts/:id/like           - Like post
POST   /api/posts/:id/comment        - Comment on post
GET    /api/posts/feed               - Get feed
GET    /api/notifications            - Get notifications
POST   /api/messages                 - Send message
GET    /api/messages/conversations   - Get chats
```

Full reference: [src/API_DOCUMENTATION.md](./src/API_DOCUMENTATION.md)

## 📚 Documentation

- **[MEDIGRAM_SETUP.md](./MEDIGRAM_SETUP.md)** - Quick setup guide
- **[DEPLOYMENT_AND_BUILD_GUIDE.md](./DEPLOYMENT_AND_BUILD_GUIDE.md)** - Complete build & deploy
- **[BUILD_ARTIFACTS.md](./BUILD_ARTIFACTS.md)** - APK/IPA & distribution
- **[src/API_DOCUMENTATION.md](./src/API_DOCUMENTATION.md)** - API reference
- **[CAPACITOR_BUILD_GUIDE.md](./CAPACITOR_BUILD_GUIDE.md)** - Mobile build details

## 🎯 Getting Started Checklist

- [ ] `npm install` - Install dependencies
- [ ] `node server.js` - Start backend
- [ ] `npm run dev` - Start frontend
- [ ] Create test account
- [ ] Test all features
- [ ] Read deployment guide
- [ ] Build for Android/iOS
- [ ] Deploy backend
- [ ] Submit to app stores

## 📞 Support & Help

Having issues?
1. Check troubleshooting in this README
2. Review [DEPLOYMENT_AND_BUILD_GUIDE.md](./DEPLOYMENT_AND_BUILD_GUIDE.md)
3. Check logs: `node server.js` and browser console
4. Search GitHub issues
5. Contact support@medigram.com

## 📄 License

MIT License - Free to use, modify, and distribute

---

## 🚀 Next Steps

1. ✅ `npm install`
2. ✅ `node server.js` (Terminal 1)
3. ✅ `npm run dev` (Terminal 2)
4. ✅ Test at http://localhost:5173
5. → Read [DEPLOYMENT_AND_BUILD_GUIDE.md](./DEPLOYMENT_AND_BUILD_GUIDE.md)
6. → Build Android/iOS apps
7. → Deploy to production
8. → Submit to app stores

**Enjoy building with Medigram!** 🏥✨

---

Originally built from Figma design at https://www.figma.com/design/PFNK0VP6eiY7kMwCYaz2oF/Medigram-Mobile-App-UI
