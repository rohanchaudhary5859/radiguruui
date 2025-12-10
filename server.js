const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'https://localhost', /^https:\/\/.*\.supabase\.co$/],
  credentials: true
}));
app.use(express.json());

// In-memory database (replace with real database in production)
const database = {
  users: {},
  posts: {},
  comments: {},
  notifications: {},
  likes: {},
  saves: {},
  follows: {},
  messages: {},
  conversations: {}
};

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Helper Functions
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
  const { password, ...userWithoutPassword } = user;
  return {
    ...userWithoutPassword,
    followers: (user.followers || []).length,
    following: (user.following || []).length,
    posts: (user.posts || []).length
  };
}

// ============ AUTH ENDPOINTS ============

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, name, specialization, hospital, phone, avatar } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, password, and name are required' });
    }

    // Check if user exists
    const existingUser = Object.values(database.users).find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Create new user
    const userId = uuidv4();
    const hashedPassword = await bcrypt.hash(password, 10);

    database.users[userId] = {
      id: userId,
      email,
      password: hashedPassword,
      name,
      specialization,
      hospital,
      phone: phone || '',
      avatar: avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${userId}`,
      bio: '',
      verified: false,
      followers: [],
      following: [],
      posts: [],
      saved: [],
      notifications: [],
      createdAt: new Date().toISOString()
    };

    const token = generateToken(userId);

    res.status(201).json({
      success: true,
      token,
      user: createUserResponse(database.users[userId])
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/signin', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = Object.values(database.users).find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = generateToken(user.id);

    res.json({
      success: true,
      token,
      user: createUserResponse(user)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ USER ENDPOINTS ============

app.get('/api/users/me', authenticateToken, (req, res) => {
  try {
    const user = database.users[req.userId];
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
    const user = database.users[req.params.userId];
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
    const user = database.users[req.userId];
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const { bio, hospital, avatar, specialization } = req.body;

    if (bio !== undefined) user.bio = bio;
    if (hospital !== undefined) user.hospital = hospital;
    if (avatar !== undefined) user.avatar = avatar;
    if (specialization !== undefined) user.specialization = specialization;

    res.json({ user: createUserResponse(user) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/users/:userId/follow', authenticateToken, (req, res) => {
  try {
    const targetUser = database.users[req.params.userId];
    if (!targetUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    const currentUser = database.users[req.userId];
    const key = `${req.userId}:${req.params.userId}`;

    const isFollowing = database.follows[key];

    if (isFollowing) {
      delete database.follows[key];
      currentUser.following = currentUser.following.filter(id => id !== req.params.userId);
      targetUser.followers = targetUser.followers.filter(id => id !== req.userId);
    } else {
      database.follows[key] = true;
      if (!currentUser.following.includes(req.params.userId)) {
        currentUser.following.push(req.params.userId);
      }
      if (!targetUser.followers.includes(req.userId)) {
        targetUser.followers.push(req.userId);
      }

      // Create notification
      const notifId = uuidv4();
      database.notifications[notifId] = {
        id: notifId,
        userId: req.params.userId,
        type: 'follow',
        fromUser: createUserResponse(currentUser),
        read: false,
        createdAt: new Date().toISOString()
      };
      targetUser.notifications.push(notifId);
    }

    res.json({ following: !isFollowing });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/users/:userId/following', authenticateToken, (req, res) => {
  try {
    const key = `${req.userId}:${req.params.userId}`;
    const following = !!database.follows[key];

    res.json({ following });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/users/:userId/posts', (req, res) => {
  try {
    const userPosts = Object.values(database.posts).filter(p => p.userId === req.params.userId);

    res.json({ posts: userPosts });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/users/me/saved', authenticateToken, (req, res) => {
  try {
    const user = database.users[req.userId];
    const savedPosts = user.saved.map(postId => database.posts[postId]).filter(p => p);

    res.json({ posts: savedPosts });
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

    const postId = uuidv4();
    const user = database.users[req.userId];

    const post = {
      id: postId,
      userId: req.userId,
      user: createUserResponse(user),
      content,
      imageUrl,
      type: type || 'post',
      likes: [],
      comments: [],
      shares: 0,
      saves: [],
      createdAt: new Date().toISOString()
    };

    database.posts[postId] = post;
    user.posts.push(postId);

    res.status(201).json({
      success: true,
      post: {
        ...post,
        likes: post.likes.length,
        comments: post.comments.length,
        saves: post.saves.length,
        isLiked: false,
        isSaved: false
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/posts/feed', authenticateToken, (req, res) => {
  try {
    const posts = Object.values(database.posts)
      .filter(p => p.type !== 'reel')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .map(post => ({
        ...post,
        likes: post.likes.length,
        comments: post.comments.length,
        saves: post.saves.length,
        isLiked: post.likes.includes(req.userId),
        isSaved: post.saves.includes(req.userId)
      }));

    res.json({ posts });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/posts/reels', authenticateToken, (req, res) => {
  try {
    const reels = Object.values(database.posts)
      .filter(p => p.type === 'reel')
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .map(post => ({
        ...post,
        likes: post.likes.length,
        comments: post.comments.length,
        saves: post.saves.length,
        isLiked: post.likes.includes(req.userId),
        isSaved: post.saves.includes(req.userId)
      }));

    res.json({ reels });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts/:postId/like', authenticateToken, (req, res) => {
  try {
    const post = database.posts[req.params.postId];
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
        const notifId = uuidv4();
        const currentUser = database.users[req.userId];
        database.notifications[notifId] = {
          id: notifId,
          userId: post.userId,
          type: 'like',
          fromUser: createUserResponse(currentUser),
          postId: req.params.postId,
          read: false,
          createdAt: new Date().toISOString()
        };
        database.users[post.userId].notifications.push(notifId);
      }
    }

    res.json({ liked: !liked, likes: post.likes.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts/:postId/save', authenticateToken, (req, res) => {
  try {
    const post = database.posts[req.params.postId];
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const user = database.users[req.userId];
    const saved = post.saves.includes(req.userId);

    if (saved) {
      post.saves = post.saves.filter(id => id !== req.userId);
      user.saved = user.saved.filter(id => id !== req.params.postId);
    } else {
      post.saves.push(req.userId);
      if (!user.saved.includes(req.params.postId)) {
        user.saved.push(req.params.postId);
      }
    }

    res.json({ saved: !saved, saves: post.saves.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts/:postId/share', authenticateToken, (req, res) => {
  try {
    const post = database.posts[req.params.postId];
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    post.shares = (post.shares || 0) + 1;

    // Create notification
    if (post.userId !== req.userId) {
      const notifId = uuidv4();
      const currentUser = database.users[req.userId];
      database.notifications[notifId] = {
        id: notifId,
        userId: post.userId,
        type: 'share',
        fromUser: createUserResponse(currentUser),
        postId: req.params.postId,
        read: false,
        createdAt: new Date().toISOString()
      };
      database.users[post.userId].notifications.push(notifId);
    }

    res.json({ shares: post.shares });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts/:postId/comment', authenticateToken, (req, res) => {
  try {
    const { content } = req.body;
    const post = database.posts[req.params.postId];

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (!content) {
      return res.status(400).json({ error: 'Comment content is required' });
    }

    const commentId = uuidv4();
    const currentUser = database.users[req.userId];

    const comment = {
      id: commentId,
      postId: req.params.postId,
      userId: req.userId,
      user: createUserResponse(currentUser),
      content,
      createdAt: new Date().toISOString()
    };

    database.comments[commentId] = comment;
    post.comments.push(commentId);

    // Create notification
    if (post.userId !== req.userId) {
      const notifId = uuidv4();
      database.notifications[notifId] = {
        id: notifId,
        userId: post.userId,
        type: 'comment',
        fromUser: createUserResponse(currentUser),
        postId: req.params.postId,
        comment: content,
        read: false,
        createdAt: new Date().toISOString()
      };
      database.users[post.userId].notifications.push(notifId);
    }

    res.status(201).json({ success: true, comment });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/posts/:postId/comments', (req, res) => {
  try {
    const post = database.posts[req.params.postId];
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const comments = post.comments
      .map(id => database.comments[id])
      .filter(c => c)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({ comments });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/posts/:postId', authenticateToken, (req, res) => {
  try {
    const post = database.posts[req.params.postId];
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (post.userId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const user = database.users[req.userId];
    user.posts = user.posts.filter(id => id !== req.params.postId);
    delete database.posts[req.params.postId];

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ NOTIFICATION ENDPOINTS ============

app.get('/api/notifications', authenticateToken, (req, res) => {
  try {
    const user = database.users[req.userId];
    const notifications = user.notifications
      .map(id => database.notifications[id])
      .filter(n => n)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({ notifications });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/notifications/:notifId/read', authenticateToken, (req, res) => {
  try {
    const notif = database.notifications[req.params.notifId];
    if (!notif) {
      return res.status(404).json({ error: 'Notification not found' });
    }

    notif.read = true;

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/notifications/read-all', authenticateToken, (req, res) => {
  try {
    const user = database.users[req.userId];
    user.notifications.forEach(notifId => {
      const notif = database.notifications[notifId];
      if (notif) notif.read = true;
    });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/notifications/:notifId', authenticateToken, (req, res) => {
  try {
    const user = database.users[req.userId];
    user.notifications = user.notifications.filter(id => id !== req.params.notifId);
    delete database.notifications[req.params.notifId];

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ MESSAGING ENDPOINTS ============

app.post('/api/messages', authenticateToken, (req, res) => {
  try {
    const { recipientId, content, type } = req.body;

    if (!recipientId || !content) {
      return res.status(400).json({ error: 'Recipient ID and content are required' });
    }

    const recipient = database.users[recipientId];
    if (!recipient) {
      return res.status(404).json({ error: 'Recipient not found' });
    }

    const conversationKey = [req.userId, recipientId].sort().join(':');
    let conversation = Object.values(database.conversations).find(
      c => c.key === conversationKey
    );

    if (!conversation) {
      const convId = uuidv4();
      conversation = {
        id: convId,
        key: conversationKey,
        participants: [req.userId, recipientId],
        lastMessage: null,
        updatedAt: new Date().toISOString(),
        messages: []
      };
      database.conversations[convId] = conversation;
    }

    const messageId = uuidv4();
    const currentUser = database.users[req.userId];

    const message = {
      id: messageId,
      conversationId: conversation.id,
      senderId: req.userId,
      recipientId,
      sender: createUserResponse(currentUser),
      content,
      type: type || 'text',
      read: false,
      reactions: [],
      createdAt: new Date().toISOString()
    };

    database.messages[messageId] = message;
    conversation.messages.push(messageId);
    conversation.lastMessage = message;
    conversation.updatedAt = new Date().toISOString();

    res.status(201).json({ success: true, message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/messages/conversations', authenticateToken, (req, res) => {
  try {
    const conversations = Object.values(database.conversations)
      .filter(c => c.participants.includes(req.userId))
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      .map(c => ({
        ...c,
        otherUser: createUserResponse(database.users[c.participants.find(id => id !== req.userId)])
      }));

    res.json({ conversations });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/messages/conversations/:conversationId', (req, res) => {
  try {
    const conversation = database.conversations[req.params.conversationId];
    if (!conversation) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    const messages = conversation.messages
      .map(id => database.messages[id])
      .filter(m => m);

    res.json({ messages });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/messages/conversations/:conversationId/read', authenticateToken, (req, res) => {
  try {
    const conversation = database.conversations[req.params.conversationId];
    if (!conversation) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    conversation.messages.forEach(messageId => {
      const msg = database.messages[messageId];
      if (msg && msg.recipientId === req.userId) {
        msg.read = true;
      }
    });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/messages/:messageId', authenticateToken, (req, res) => {
  try {
    const message = database.messages[req.params.messageId];
    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }

    if (message.senderId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    delete database.messages[req.params.messageId];

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/messages/:messageId/react', authenticateToken, (req, res) => {
  try {
    const { reaction } = req.body;
    const message = database.messages[req.params.messageId];

    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }

    const existingReaction = message.reactions.find(r => r.userId === req.userId);
    if (existingReaction) {
      existingReaction.reaction = reaction;
    } else {
      message.reactions.push({ userId: req.userId, reaction });
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ SEARCH ENDPOINTS ============

app.get('/api/search', (req, res) => {
  try {
    const { q, type } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    const query = q.toLowerCase();
    let results = { users: [], posts: [], tags: [] };

    if (type === 'all' || type === 'users') {
      results.users = Object.values(database.users)
        .filter(u => u.name.toLowerCase().includes(query) || u.specialization?.toLowerCase().includes(query))
        .map(u => createUserResponse(u));
    }

    if (type === 'all' || type === 'posts') {
      results.posts = Object.values(database.posts)
        .filter(p => p.content.toLowerCase().includes(query))
        .map(p => ({
          ...p,
          likes: p.likes.length,
          comments: p.comments.length,
          saves: p.saves.length
        }));
    }

    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/search/trending', (req, res) => {
  try {
    const tags = {};

    Object.values(database.posts).forEach(post => {
      const postTags = post.content.match(/#\w+/g) || [];
      postTags.forEach(tag => {
        tags[tag] = (tags[tag] || 0) + 1;
      });
    });

    const trending = Object.entries(tags)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([tag, count]) => ({ tag, count }));

    res.json({ trending });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ SEARCH USER ============

app.get('/api/search/users', (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    const query = q.toLowerCase();
    const users = Object.values(database.users)
      .filter(u => u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query))
      .map(u => createUserResponse(u));

    res.json({ users });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ STORIES ENDPOINTS ============

app.post('/api/stories', authenticateToken, (req, res) => {
  try {
    const { imageUrl } = req.body;

    if (!imageUrl) {
      return res.status(400).json({ error: 'Image URL is required' });
    }

    const storyId = uuidv4();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const story = {
      id: storyId,
      userId: req.userId,
      user: createUserResponse(database.users[req.userId]),
      imageUrl,
      createdAt: new Date().toISOString(),
      expiresAt: expiresAt.toISOString(),
      views: []
    };

    database.stories = database.stories || {};
    database.stories[storyId] = story;

    res.status(201).json({ success: true, story });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/stories', (req, res) => {
  try {
    database.stories = database.stories || {};
    const now = new Date();
    const activeStories = Object.values(database.stories)
      .filter(s => new Date(s.expiresAt) > now)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({ stories: activeStories });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ HEALTH CHECK ============

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// ============ START SERVER ============

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✓ Medigram Backend Server running on port ${PORT}`);
  console.log(`✓ API URL: http://localhost:${PORT}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
