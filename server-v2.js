// ============================================================
// MEDIGRAM PRODUCTION SERVER V2
// Real Database, OTP Verification, Email Verification
// No Demo Accounts - Everything is Real
// ============================================================

const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

// Import our custom modules
const database = require('./database');
const emailService = require('./email-service');

const app = express();

// ============ MIDDLEWARE ============
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'https://localhost'
  ],
  credentials: true
}));
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'medigram-secret-key-change-in-production-12345';

// ============ HELPER FUNCTIONS ============

function generateToken(userId) {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
}

function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }

  req.userId = decoded.userId;
  next();
}

function createUserResponse(user) {
  if (!user) return null;
  
  const { password, ...userWithoutPassword } = user;
  return {
    ...userWithoutPassword,
    followers: (user.followers || []).length,
    following: (user.following || []).length,
    posts: (user.posts || []).length,
    verified: user.verified || false,
    emailVerified: user.emailVerified || false
  };
}

// ============ AUTH ENDPOINTS - SIGNUP ============

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, name, specialization, hospital, phone } = req.body;

    // Validate input
    if (!email || !password || !name) {
      return res.status(400).json({ 
        error: 'Email, password, and name are required' 
      });
    }

    // Check password strength
    if (password.length < 6) {
      return res.status(400).json({ 
        error: 'Password must be at least 6 characters' 
      });
    }

    // Check if user exists
    const existingUser = database.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ 
        error: 'Email already registered. Please login instead.' 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate real user ID
    const userId = uuidv4();

    // Create user with database
    const user = database.createUser(userId, {
      id: userId,
      email,
      password: hashedPassword,
      name,
      specialization: specialization || '',
      hospital: hospital || '',
      phone: phone || '',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userId}`,
      bio: '',
      verified: false,
      emailVerified: false,
      phoneVerified: false
    });

    // Generate OTP
    const otp = emailService.generateOTP(6);
    database.createOTP(email, otp);

    // Send verification email
    await emailService.sendVerificationOTP(email, otp, name);

    // Generate token
    const token = generateToken(userId);

    res.status(201).json({
      success: true,
      message: 'Account created successfully. Please verify your email.',
      token,
      user: createUserResponse(user),
      requiresEmailVerification: true
    });

  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: error.message || 'Signup failed' });
  }
});

// ============ AUTH ENDPOINTS - EMAIL VERIFICATION ============

app.post('/api/auth/verify-email', async (req, res) => {
  try {
    const { email, code } = req.body;

    if (!email || !code) {
      return res.status(400).json({ error: 'Email and code are required' });
    }

    // Verify OTP
    const otp = database.verifyOTP(email, code);
    if (!otp) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    // Mark user as verified
    const user = database.getUserByEmail(email);
    if (user) {
      database.updateUser(user.id, { emailVerified: true });
      
      // Send welcome email
      await emailService.sendWelcomeEmail(email, user.name);
    }

    res.json({
      success: true,
      message: 'Email verified successfully',
      user: createUserResponse(user)
    });

  } catch (error) {
    console.error('Email verification error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============ AUTH ENDPOINTS - RESEND OTP ============

app.post('/api/auth/resend-otp', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const user = database.getUserByEmail(email);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (user.emailVerified) {
      return res.status(400).json({ error: 'Email already verified' });
    }

    // Generate new OTP
    const otp = emailService.generateOTP(6);
    database.createOTP(email, otp);

    // Send email
    await emailService.sendVerificationOTP(email, otp, user.name);

    res.json({
      success: true,
      message: 'OTP sent to your email'
    });

  } catch (error) {
    console.error('Resend OTP error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============ AUTH ENDPOINTS - LOGIN ============

app.post('/api/auth/signin', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user
    const user = database.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check if email verified
    if (!user.emailVerified) {
      return res.status(403).json({ 
        error: 'Please verify your email first',
        requiresEmailVerification: true
      });
    }

    // Generate token
    const token = generateToken(user.id);
    database.createSession(user.id, token);

    res.json({
      success: true,
      token,
      user: createUserResponse(user)
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============ AUTH ENDPOINTS - LOGOUT ============

app.post('/api/auth/logout', authenticateToken, (req, res) => {
  try {
    // Optionally invalidate session in database
    res.json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ USER ENDPOINTS ============

app.get('/api/users/me', authenticateToken, (req, res) => {
  try {
    const user = database.getUser(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user: createUserResponse(user) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/users/:userId', (req, res) => {
  try {
    const user = database.getUser(req.params.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user: createUserResponse(user) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/users/me', authenticateToken, (req, res) => {
  try {
    const { bio, hospital, avatar, specialization } = req.body;
    
    const user = database.updateUser(req.userId, {
      bio: bio || undefined,
      hospital: hospital || undefined,
      avatar: avatar || undefined,
      specialization: specialization || undefined
    });

    res.json({ user: createUserResponse(user) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/users/:userId/follow', authenticateToken, (req, res) => {
  try {
    const targetUser = database.getUser(req.params.userId);
    if (!targetUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    const isFollowing = database.isFollowing(req.userId, req.params.userId);

    if (isFollowing) {
      database.removeFollow(req.userId, req.params.userId);
    } else {
      database.addFollow(req.userId, req.params.userId);
      
      // Create notification
      database.createNotification(
        req.params.userId,
        'follow',
        req.userId,
        { followerId: req.userId }
      );
    }

    const user = database.getUser(req.userId);
    res.json({ following: !isFollowing, user: createUserResponse(user) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/users/:userId/following', authenticateToken, (req, res) => {
  try {
    const isFollowing = database.isFollowing(req.userId, req.params.userId);
    res.json({ following: isFollowing });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ POST ENDPOINTS ============

app.post('/api/posts', authenticateToken, (req, res) => {
  try {
    const { content, imageUrl, type } = req.body;

    if (!content || !imageUrl) {
      return res.status(400).json({ error: 'Content and imageUrl are required' });
    }

    const post = database.createPost(req.userId, {
      content,
      imageUrl,
      type: type || 'post'
    });

    // Create notification for followers
    const currentUser = database.getUser(req.userId);
    if (currentUser && currentUser.followers) {
      currentUser.followers.forEach(followerId => {
        database.createNotification(
          followerId,
          'post',
          req.userId,
          { postId: post.id }
        );
      });
    }

    res.status(201).json({
      success: true,
      post: {
        ...post,
        likes: post.likes.length,
        comments: post.comments.length,
        saves: post.saves.length,
        isLiked: false,
        isSaved: false,
        user: createUserResponse(currentUser)
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/posts/feed', authenticateToken, (req, res) => {
  try {
    const allPosts = database.getAllPosts();
    
    const postsWithDetails = allPosts.map(post => ({
      ...post,
      likes: post.likes.length,
      comments: post.comments.length,
      saves: post.saves.length,
      isLiked: post.likes.includes(req.userId),
      isSaved: post.saves.includes(req.userId),
      user: createUserResponse(database.getUser(post.userId))
    }));

    res.json({ posts: postsWithDetails });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/posts/reels', authenticateToken, (req, res) => {
  try {
    const allPosts = database.getAllPosts();
    const reels = allPosts.filter(p => p.type === 'reel');

    const reelsWithDetails = reels.map(post => ({
      ...post,
      likes: post.likes.length,
      comments: post.comments.length,
      saves: post.saves.length,
      isLiked: post.likes.includes(req.userId),
      isSaved: post.saves.includes(req.userId),
      user: createUserResponse(database.getUser(post.userId))
    }));

    res.json({ reels: reelsWithDetails });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts/:postId/like', authenticateToken, (req, res) => {
  try {
    const post = database.getPost(req.params.postId);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const liked = post.likes.includes(req.userId);

    if (liked) {
      post.likes = post.likes.filter(id => id !== req.userId);
    } else {
      post.likes.push(req.userId);
      
      // Create notification
      if (post.userId !== req.userId) {
        database.createNotification(
          post.userId,
          'like',
          req.userId,
          { postId: req.params.postId }
        );
      }
    }

    res.json({ 
      liked: !liked, 
      likes: post.likes.length 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts/:postId/save', authenticateToken, (req, res) => {
  try {
    const post = database.getPost(req.params.postId);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const saved = post.saves.includes(req.userId);

    if (saved) {
      post.saves = post.saves.filter(id => id !== req.userId);
    } else {
      post.saves.push(req.userId);
    }

    res.json({ 
      saved: !saved, 
      saves: post.saves.length 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts/:postId/comment', authenticateToken, (req, res) => {
  try {
    const { content } = req.body;
    const post = database.getPost(req.params.postId);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (!content) {
      return res.status(400).json({ error: 'Comment content is required' });
    }

    const comment = database.createComment(req.params.postId, req.userId, content);

    // Create notification
    if (post.userId !== req.userId) {
      database.createNotification(
        post.userId,
        'comment',
        req.userId,
        { postId: req.params.postId, comment: content }
      );
    }

    res.status(201).json({ 
      success: true, 
      comment: {
        ...comment,
        user: createUserResponse(database.getUser(req.userId))
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/posts/:postId/comments', (req, res) => {
  try {
    const post = database.getPost(req.params.postId);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const allComments = post.comments
      .map(id => database.data.comments[id])
      .filter(c => c)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({ comments: allComments });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ NOTIFICATION ENDPOINTS ============

app.get('/api/notifications', authenticateToken, (req, res) => {
  try {
    const user = database.getUser(req.userId);
    const notifications = (user.notifications || [])
      .map(id => database.data.notifications[id])
      .filter(n => n)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({ notifications });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/notifications/:notifId/read', authenticateToken, (req, res) => {
  try {
    const notif = database.data.notifications[req.params.notifId];
    if (!notif) {
      return res.status(404).json({ error: 'Notification not found' });
    }

    notif.read = true;
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ HEALTH CHECK ============

app.get('/api/health', (req, res) => {
  const stats = database.getStats();
  res.json({ 
    status: 'ok', 
    message: 'Medigram Backend V2 Running',
    stats
  });
});

// ============ START SERVER ============

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║  🏥 MEDIGRAM PRODUCTION SERVER V2 STARTED                  ║
║                                                              ║
║  ✓ Real Database with Persistence                           ║
║  ✓ OTP Email Verification                                   ║
║  ✓ Real Account Creation                                    ║
║  ✓ No Demo Data - Everything is Real                        ║
║                                                              ║
║  🌐 API URL: http://localhost:${PORT}                          ║
║  📊 Health: http://localhost:${PORT}/api/health                ║
║  📧 Email Service: ${process.env.SMTP_HOST ? 'Production' : 'Development (Console)'} ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
