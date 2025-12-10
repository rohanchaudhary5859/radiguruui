// ============================================================
// MEDIGRAM DATABASE MODULE - PERSISTENT STORAGE
// Real Database with OTP, Email Verification, and User Management
// ============================================================

const fs = require('fs');
const path = require('path');

const DATABASE_FILE = path.join(__dirname, 'medigram-database.json');

// Initialize database
class MedigramDatabase {
  constructor() {
    this.data = {
      users: {},
      posts: {},
      comments: {},
      notifications: {},
      likes: {},
      saves: {},
      follows: {},
      messages: {},
      conversations: {},
      otps: {},
      verifications: {},
      sessions: {},
      questions: {},
      answers: {},
      communities: {},
      cases: {},
      badges: {}
    };
    this.loadFromFile();
  }

  // Load database from file
  loadFromFile() {
    try {
      if (fs.existsSync(DATABASE_FILE)) {
        const fileData = fs.readFileSync(DATABASE_FILE, 'utf-8');
        this.data = JSON.parse(fileData);
        console.log('✓ Database loaded from file');
      } else {
        this.saveToFile();
        console.log('✓ New database created');
      }
    } catch (error) {
      console.error('Error loading database:', error);
      this.data = {
        users: {},
        posts: {},
        comments: {},
        notifications: {},
        likes: {},
        saves: {},
        follows: {},
        messages: {},
        conversations: {},
        otps: {},
        verifications: {},
        sessions: {},
        questions: {},
        answers: {},
        communities: {},
        cases: {},
        badges: {}
      };
    }
  }

  // Save database to file
  saveToFile() {
    try {
      fs.writeFileSync(DATABASE_FILE, JSON.stringify(this.data, null, 2));
    } catch (error) {
      console.error('Error saving database:', error);
    }
  }

  // Get all data
  getAll() {
    return this.data;
  }

  // User operations
  createUser(userId, userData) {
    this.data.users[userId] = {
      ...userData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      verified: false,
      emailVerified: false,
      phoneVerified: false,
      posts: [],
      followers: [],
      following: [],
      saved: [],
      notifications: []
    };
    this.saveToFile();
    return this.data.users[userId];
  }

  getUser(userId) {
    return this.data.users[userId];
  }

  updateUser(userId, updates) {
    if (this.data.users[userId]) {
      this.data.users[userId] = {
        ...this.data.users[userId],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      this.saveToFile();
      return this.data.users[userId];
    }
    return null;
  }

  getUserByEmail(email) {
    return Object.values(this.data.users).find(u => u.email === email);
  }

  getAllUsers() {
    return Object.values(this.data.users);
  }

  // OTP operations
  createOTP(email, otpCode) {
    const otpId = `otp_${Date.now()}`;
    this.data.otps[otpId] = {
      id: otpId,
      email,
      code: otpCode,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 minutes
      attempts: 0,
      verified: false
    };
    this.saveToFile();
    return this.data.otps[otpId];
  }

  verifyOTP(email, code) {
    const otp = Object.values(this.data.otps).find(
      o => o.email === email && o.code === code && !o.verified
    );

    if (!otp) return null;
    if (new Date() > new Date(otp.expiresAt)) return null;
    if (otp.attempts > 5) return null;

    otp.verified = true;
    this.saveToFile();
    return otp;
  }

  // Post operations
  createPost(userId, postData) {
    const postId = `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.data.posts[postId] = {
      id: postId,
      userId,
      ...postData,
      likes: [],
      comments: [],
      shares: 0,
      saves: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add to user's posts
    const user = this.data.users[userId];
    if (user && !user.posts.includes(postId)) {
      user.posts.push(postId);
    }
    
    this.saveToFile();
    return this.data.posts[postId];
  }

  getPost(postId) {
    return this.data.posts[postId];
  }

  getAllPosts() {
    return Object.values(this.data.posts).sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  deletePost(postId) {
    delete this.data.posts[postId];
    this.saveToFile();
  }

  // Comment operations
  createComment(postId, userId, content) {
    const commentId = `comment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.data.comments[commentId] = {
      id: commentId,
      postId,
      userId,
      content,
      likes: 0,
      createdAt: new Date().toISOString()
    };

    const post = this.data.posts[postId];
    if (post && !post.comments.includes(commentId)) {
      post.comments.push(commentId);
    }

    this.saveToFile();
    return this.data.comments[commentId];
  }

  // Follow operations
  addFollow(userId, targetUserId) {
    const key = `${userId}:${targetUserId}`;
    this.data.follows[key] = {
      follower: userId,
      following: targetUserId,
      createdAt: new Date().toISOString()
    };

    const user = this.data.users[userId];
    const targetUser = this.data.users[targetUserId];

    if (user && !user.following.includes(targetUserId)) {
      user.following.push(targetUserId);
    }
    if (targetUser && !targetUser.followers.includes(userId)) {
      targetUser.followers.push(userId);
    }

    this.saveToFile();
    return true;
  }

  removeFollow(userId, targetUserId) {
    const key = `${userId}:${targetUserId}`;
    delete this.data.follows[key];

    const user = this.data.users[userId];
    const targetUser = this.data.users[targetUserId];

    if (user) {
      user.following = user.following.filter(id => id !== targetUserId);
    }
    if (targetUser) {
      targetUser.followers = targetUser.followers.filter(id => id !== userId);
    }

    this.saveToFile();
    return true;
  }

  isFollowing(userId, targetUserId) {
    const key = `${userId}:${targetUserId}`;
    return !!this.data.follows[key];
  }

  // Message operations
  createMessage(conversationId, userId, content) {
    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.data.messages[messageId] = {
      id: messageId,
      conversationId,
      userId,
      content,
      read: false,
      createdAt: new Date().toISOString()
    };
    this.saveToFile();
    return this.data.messages[messageId];
  }

  // Notification operations
  createNotification(userId, type, fromUserId, data) {
    const notifId = `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.data.notifications[notifId] = {
      id: notifId,
      userId,
      type,
      fromUserId,
      ...data,
      read: false,
      createdAt: new Date().toISOString()
    };

    const user = this.data.users[userId];
    if (user && !user.notifications.includes(notifId)) {
      user.notifications.push(notifId);
    }

    this.saveToFile();
    return this.data.notifications[notifId];
  }

  // Session operations
  createSession(userId, token) {
    const sessionId = `session_${Date.now()}`;
    this.data.sessions[sessionId] = {
      id: sessionId,
      userId,
      token,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    };
    this.saveToFile();
    return this.data.sessions[sessionId];
  }

  getSession(sessionId) {
    return this.data.sessions[sessionId];
  }

  deleteSession(sessionId) {
    delete this.data.sessions[sessionId];
    this.saveToFile();
  }

  // Q&A operations
  createQuestion(userId, questionData) {
    const questionId = `qa_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    this.data.questions[questionId] = {
      id: questionId,
      userId,
      ...questionData,
      answers: [],
      views: 0,
      createdAt: new Date().toISOString()
    };
    this.saveToFile();
    return this.data.questions[questionId];
  }

  // Badge operations
  createBadge(userId, badgeId) {
    const badgeKey = `${userId}_${badgeId}`;
    this.data.badges[badgeKey] = {
      userId,
      badgeId,
      awardedAt: new Date().toISOString()
    };
    this.saveToFile();
    return this.data.badges[badgeKey];
  }

  // Stats
  getStats() {
    return {
      totalUsers: Object.keys(this.data.users).length,
      totalPosts: Object.keys(this.data.posts).length,
      totalComments: Object.keys(this.data.comments).length,
      totalMessages: Object.keys(this.data.messages).length,
      totalNotifications: Object.keys(this.data.notifications).length
    };
  }

  // Clear all data (for testing only)
  clearAll() {
    this.data = {
      users: {},
      posts: {},
      comments: {},
      notifications: {},
      likes: {},
      saves: {},
      follows: {},
      messages: {},
      conversations: {},
      otps: {},
      verifications: {},
      sessions: {},
      questions: {},
      answers: {},
      communities: {},
      cases: {},
      badges: {}
    };
    this.saveToFile();
  }

  // Export data
  exportData() {
    return JSON.stringify(this.data, null, 2);
  }
}

module.exports = new MedigramDatabase();
