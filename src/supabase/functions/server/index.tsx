import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors());
app.use('*', logger(console.log));

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// Helper to verify user
async function verifyUser(request: Request) {
  const accessToken = request.headers.get('Authorization')?.split(' ')[1];
  if (!accessToken) return null;
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) return null;
  
  return user.id;
}

// ============ AUTH ROUTES ============

// Sign up
app.post('/make-server-9051de8e/auth/signup', async (c) => {
  try {
    const body = await c.req.json();
    const { email, password, name, specialization, hospital, phone, avatar } = body;

    // Create user
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { name, specialization, hospital, phone }
    });

    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: error.message }, 400);
    }

    // Create user profile
    const userId = data.user.id;
    await kv.set(`user:${userId}`, {
      id: userId,
      email,
      name,
      specialization,
      hospital,
      phone: phone || '',
      avatar: avatar || `https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&seed=${userId}`,
      bio: '',
      verified: false,
      followers: 0,
      following: 0,
      posts: 0,
      createdAt: new Date().toISOString()
    });

    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.log('Signup error:', error);
    return c.json({ error: 'Failed to sign up' }, 500);
  }
});

// Seed demo data (for development/testing)
app.post('/make-server-9051de8e/auth/seed-demo', async (c) => {
  try {
    console.log('Seeding demo data...');
    
    // Create demo doctor account
    const demoEmail = 'demo@medigram.com';
    const demoPassword = 'demo123';
    
    // Try to create demo user
    const { data, error } = await supabase.auth.admin.createUser({
      email: demoEmail,
      password: demoPassword,
      email_confirm: true,
      user_metadata: { 
        name: 'Dr. Demo Account',
        specialization: 'Cardiology',
        hospital: 'Demo Medical Center'
      }
    });

    if (error && !error.message.includes('already registered')) {
      console.log('Demo user creation error:', error);
      return c.json({ error: error.message }, 400);
    }

    const userId = data?.user?.id;
    
    if (userId) {
      // Create user profile
      await kv.set(`user:${userId}`, {
        id: userId,
        email: demoEmail,
        name: 'Dr. Demo Account',
        specialization: 'Cardiology',
        hospital: 'Demo Medical Center',
        avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
        bio: 'Demo account for testing Medigram features',
        verified: true,
        followers: 150,
        following: 89,
        posts: 12,
        createdAt: new Date().toISOString()
      });

      // Create some demo posts
      const demoPostIds = [];
      for (let i = 0; i < 3; i++) {
        const postId = `post_demo_${Date.now()}_${i}`;
        await kv.set(`post:${postId}`, {
          id: postId,
          userId,
          content: `This is a demo post #${i + 1}. Welcome to Medigram! 🏥`,
          imageUrl: `https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&fit=crop&seed=${i}`,
          type: 'post',
          likes: 42 + i * 10,
          comments: 8 + i * 2,
          shares: 3 + i,
          saves: 15 + i * 3,
          createdAt: new Date(Date.now() - i * 3600000).toISOString()
        });
        demoPostIds.push(postId);
      }
      
      await kv.set(`user:${userId}:posts`, demoPostIds);
      
      // Create additional demo users to follow
      const demoUsers = [
        { name: 'Dr. Sarah Johnson', specialization: 'Neurosurgery', hospital: 'City Hospital', email: 'sarah@medigram.com' },
        { name: 'Dr. Michael Chen', specialization: 'Pediatrics', hospital: 'Children\'s Medical Center', email: 'michael@medigram.com' },
        { name: 'Dr. Emily Rodriguez', specialization: 'Radiology', hospital: 'General Hospital', email: 'emily@medigram.com' },
        { name: 'Dr. David Kim', specialization: 'Oncology', hospital: 'Cancer Research Institute', email: 'david@medigram.com' },
        { name: 'Dr. Lisa Patel', specialization: 'Dermatology', hospital: 'Skin Care Clinic', email: 'lisa@medigram.com' },
      ];

      for (let i = 0; i < demoUsers.length; i++) {
        const demoUser = demoUsers[i];
        const { data: userData } = await supabase.auth.admin.createUser({
          email: demoUser.email,
          password: 'demo123',
          email_confirm: true,
          user_metadata: demoUser
        });

        if (userData?.user?.id) {
          const demoUserId = userData.user.id;
          await kv.set(`user:${demoUserId}`, {
            id: demoUserId,
            email: demoUser.email,
            name: demoUser.name,
            specialization: demoUser.specialization,
            hospital: demoUser.hospital,
            avatar: `https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&seed=${i}`,
            bio: `${demoUser.specialization} specialist at ${demoUser.hospital}`,
            verified: true,
            followers: Math.floor(Math.random() * 500) + 100,
            following: Math.floor(Math.random() * 200) + 50,
            posts: Math.floor(Math.random() * 20) + 5,
            createdAt: new Date().toISOString()
          });

          // Create posts for each demo user
          const userPostIds = [];
          const postCount = Math.floor(Math.random() * 3) + 2;
          for (let j = 0; j < postCount; j++) {
            const postId = `post_${demoUserId}_${Date.now()}_${j}`;
            await kv.set(`post:${postId}`, {
              id: postId,
              userId: demoUserId,
              content: `Medical insight from ${demoUser.name} about ${demoUser.specialization} #medicine #${demoUser.specialization.toLowerCase()}`,
              imageUrl: `https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&fit=crop&seed=${i * 10 + j}`,
              type: Math.random() > 0.5 ? 'post' : 'reel',
              likes: Math.floor(Math.random() * 100) + 10,
              comments: Math.floor(Math.random() * 20) + 2,
              shares: Math.floor(Math.random() * 10) + 1,
              saves: Math.floor(Math.random() * 30) + 5,
              createdAt: new Date(Date.now() - (i * 86400000) - (j * 3600000)).toISOString()
            });
            userPostIds.push(postId);
          }
          await kv.set(`user:${demoUserId}:posts`, userPostIds);

          // Auto-follow these users from the main demo account
          await kv.set(`follow:${userId}:${demoUserId}`, true);

          // Create a story for some users
          if (Math.random() > 0.5) {
            const storyId = `story_${demoUserId}_${Date.now()}`;
            await kv.set(`story:${storyId}`, {
              id: storyId,
              userId: demoUserId,
              imageUrl: `https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&fit=crop&seed=story_${i}`,
              createdAt: new Date().toISOString(),
              expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
            });
            await kv.set(`user:${demoUserId}:stories`, [storyId]);
          }
        }
      }

      // Update main demo user's following count
      const mainUser = await kv.get(`user:${userId}`);
      if (mainUser) {
        mainUser.following = (mainUser.following || 0) + demoUsers.length;
        await kv.set(`user:${userId}`, mainUser);
      }
    }

    return c.json({ 
      success: true, 
      message: 'Demo data seeded successfully',
      credentials: {
        email: demoEmail,
        password: demoPassword
      }
    });
  } catch (error) {
    console.log('Seed demo error:', error);
    return c.json({ error: 'Failed to seed demo data' }, 500);
  }
});

// ============ USER ROUTES ============

// Get current user profile
app.get('/make-server-9051de8e/users/me', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const userProfile = await kv.get(`user:${userId}`);
  if (!userProfile) return c.json({ error: 'User not found' }, 404);

  return c.json({ user: userProfile });
});

// Get user profile by ID
app.get('/make-server-9051de8e/users/:userId', async (c) => {
  const userId = c.req.param('userId');
  const userProfile = await kv.get(`user:${userId}`);
  
  if (!userProfile) return c.json({ error: 'User not found' }, 404);
  
  return c.json({ user: userProfile });
});

// Update user profile
app.put('/make-server-9051de8e/users/me', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const updates = await c.req.json();
  const currentProfile = await kv.get(`user:${userId}`);
  
  if (!currentProfile) return c.json({ error: 'User not found' }, 404);

  const updatedProfile = { ...currentProfile, ...updates };
  await kv.set(`user:${userId}`, updatedProfile);

  return c.json({ user: updatedProfile });
});

// ============ POST ROUTES ============

// Create post
app.post('/make-server-9051de8e/posts', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  try {
    const body = await c.req.json();
    const { content, imageUrl, type = 'post' } = body;

    const postId = `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const post = {
      id: postId,
      userId,
      content,
      imageUrl,
      type, // 'post' or 'reel'
      likes: 0,
      comments: 0,
      shares: 0,
      saves: 0,
      createdAt: new Date().toISOString()
    };

    await kv.set(`post:${postId}`, post);
    
    // Add to user's posts list
    const userPosts = await kv.get(`user:${userId}:posts`) || [];
    userPosts.unshift(postId);
    await kv.set(`user:${userId}:posts`, userPosts);

    // Update user post count
    const userProfile = await kv.get(`user:${userId}`);
    if (userProfile) {
      userProfile.posts = (userProfile.posts || 0) + 1;
      await kv.set(`user:${userId}`, userProfile);
    }

    return c.json({ post });
  } catch (error) {
    console.log('Create post error:', error);
    return c.json({ error: 'Failed to create post' }, 500);
  }
});

// Get feed posts
app.get('/make-server-9051de8e/posts/feed', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  try {
    // Get list of users the current user is following
    const followingKeys = await kv.getByPrefix(`follow:${userId}:`);
    const followingUserIds = followingKeys.map((key: any) => {
      // Extract target user ID from key like "follow:userId:targetId"
      const parts = key.split(':');
      return parts[2];
    }).filter((id: string) => id);

    // Also include current user's own posts
    followingUserIds.push(userId);

    // Get all posts
    const allKeys = await kv.getByPrefix('post:');
    // Filter to only show posts from followed users and exclude reels
    const posts = allKeys.filter((p: any) => 
      p.type !== 'reel' && followingUserIds.includes(p.userId)
    );
    
    // Sort by created date
    posts.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    // Get user data for each post
    const postsWithUsers = await Promise.all(posts.map(async (post: any) => {
      const user = await kv.get(`user:${post.userId}`);
      const isLiked = await kv.get(`like:${userId}:${post.id}`) || false;
      const isSaved = await kv.get(`save:${userId}:${post.id}`) || false;
      return { ...post, user, isLiked, isSaved };
    }));

    return c.json({ posts: postsWithUsers.slice(0, 50) });
  } catch (error) {
    console.log('Get feed error:', error);
    return c.json({ error: 'Failed to get feed' }, 500);
  }
});

// Get reels
app.get('/make-server-9051de8e/posts/reels', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  try {
    // Get list of users the current user is following
    const followingKeys = await kv.getByPrefix(`follow:${userId}:`);
    const followingUserIds = followingKeys.map((key: any) => {
      const parts = key.split(':');
      return parts[2];
    }).filter((id: string) => id);

    // Also include current user's own reels
    followingUserIds.push(userId);

    const allKeys = await kv.getByPrefix('post:');
    // Filter to only show reels from followed users
    const reels = allKeys.filter((p: any) => 
      p.type === 'reel' && followingUserIds.includes(p.userId)
    );
    
    reels.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const reelsWithUsers = await Promise.all(reels.map(async (reel: any) => {
      const user = await kv.get(`user:${reel.userId}`);
      const isLiked = await kv.get(`like:${userId}:${reel.id}`) || false;
      const isSaved = await kv.get(`save:${userId}:${reel.id}`) || false;
      return { ...reel, user, isLiked, isSaved };
    }));

    return c.json({ reels: reelsWithUsers });
  } catch (error) {
    console.log('Get reels error:', error);
    return c.json({ error: 'Failed to get reels' }, 500);
  }
});

// Like/Unlike post
app.post('/make-server-9051de8e/posts/:postId/like', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const postId = c.req.param('postId');
  const post = await kv.get(`post:${postId}`);
  
  if (!post) return c.json({ error: 'Post not found' }, 404);

  const likeKey = `like:${userId}:${postId}`;
  const isLiked = await kv.get(likeKey);

  if (isLiked) {
    // Unlike
    await kv.del(likeKey);
    post.likes = Math.max(0, (post.likes || 0) - 1);
  } else {
    // Like
    await kv.set(likeKey, true);
    post.likes = (post.likes || 0) + 1;
    
    // Create notification
    if (post.userId !== userId) {
      const notifId = `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const liker = await kv.get(`user:${userId}`);
      await kv.set(`notification:${notifId}`, {
        id: notifId,
        userId: post.userId,
        type: 'like',
        fromUser: liker,
        postId,
        read: false,
        createdAt: new Date().toISOString()
      });
      
      const userNotifs = await kv.get(`user:${post.userId}:notifications`) || [];
      userNotifs.unshift(notifId);
      await kv.set(`user:${post.userId}:notifications`, userNotifs);
    }
  }

  await kv.set(`post:${postId}`, post);
  return c.json({ liked: !isLiked, likes: post.likes });
});

// Save/Unsave post
app.post('/make-server-9051de8e/posts/:postId/save', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const postId = c.req.param('postId');
  const post = await kv.get(`post:${postId}`);
  
  if (!post) return c.json({ error: 'Post not found' }, 404);

  const saveKey = `save:${userId}:${postId}`;
  const isSaved = await kv.get(saveKey);

  if (isSaved) {
    // Unsave
    await kv.del(saveKey);
    post.saves = Math.max(0, (post.saves || 0) - 1);
    
    // Remove from saved list
    const savedPosts = await kv.get(`user:${userId}:saved`) || [];
    const filtered = savedPosts.filter((id: string) => id !== postId);
    await kv.set(`user:${userId}:saved`, filtered);
  } else {
    // Save
    await kv.set(saveKey, true);
    post.saves = (post.saves || 0) + 1;
    
    // Add to saved list
    const savedPosts = await kv.get(`user:${userId}:saved`) || [];
    savedPosts.unshift(postId);
    await kv.set(`user:${userId}:saved`, savedPosts);
  }

  await kv.set(`post:${postId}`, post);
  return c.json({ saved: !isSaved, saves: post.saves });
});

// Share post
app.post('/make-server-9051de8e/posts/:postId/share', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const postId = c.req.param('postId');
  const post = await kv.get(`post:${postId}`);
  
  if (!post) return c.json({ error: 'Post not found' }, 404);

  post.shares = (post.shares || 0) + 1;
  await kv.set(`post:${postId}`, post);

  // Create notification
  if (post.userId !== userId) {
    const notifId = `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const sharer = await kv.get(`user:${userId}`);
    await kv.set(`notification:${notifId}`, {
      id: notifId,
      userId: post.userId,
      type: 'share',
      fromUser: sharer,
      postId,
      read: false,
      createdAt: new Date().toISOString()
    });
    
    const userNotifs = await kv.get(`user:${post.userId}:notifications`) || [];
    userNotifs.unshift(notifId);
    await kv.set(`user:${post.userId}:notifications`, userNotifs);
  }

  return c.json({ shares: post.shares });
});

// Comment on post
app.post('/make-server-9051de8e/posts/:postId/comment', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const postId = c.req.param('postId');
  const { content } = await c.req.json();
  
  const post = await kv.get(`post:${postId}`);
  if (!post) return c.json({ error: 'Post not found' }, 404);

  const commentId = `comment_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const comment = {
    id: commentId,
    postId,
    userId,
    content,
    likes: 0,
    createdAt: new Date().toISOString()
  };

  await kv.set(`comment:${commentId}`, comment);
  
  // Add to post comments
  const postComments = await kv.get(`post:${postId}:comments`) || [];
  postComments.push(commentId);
  await kv.set(`post:${postId}:comments`, postComments);

  // Update comment count
  post.comments = (post.comments || 0) + 1;
  await kv.set(`post:${postId}`, post);

  // Create notification
  if (post.userId !== userId) {
    const notifId = `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const commenter = await kv.get(`user:${userId}`);
    await kv.set(`notification:${notifId}`, {
      id: notifId,
      userId: post.userId,
      type: 'comment',
      fromUser: commenter,
      postId,
      comment: content,
      read: false,
      createdAt: new Date().toISOString()
    });
    
    const userNotifs = await kv.get(`user:${post.userId}:notifications`) || [];
    userNotifs.unshift(notifId);
    await kv.set(`user:${post.userId}:notifications`, userNotifs);
  }

  const user = await kv.get(`user:${userId}`);
  return c.json({ comment: { ...comment, user } });
});

// Get post comments
app.get('/make-server-9051de8e/posts/:postId/comments', async (c) => {
  const postId = c.req.param('postId');
  
  const commentIds = await kv.get(`post:${postId}:comments`) || [];
  const comments = await Promise.all(commentIds.map(async (id: string) => {
    const comment = await kv.get(`comment:${id}`);
    if (!comment) return null;
    const user = await kv.get(`user:${comment.userId}`);
    return { ...comment, user };
  }));

  return c.json({ comments: comments.filter(c => c !== null) });
});

// ============ NOTIFICATION ROUTES ============

// Get notifications
app.get('/make-server-9051de8e/notifications', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  try {
    const notifIds = await kv.get(`user:${userId}:notifications`) || [];
    const notifications = await Promise.all(notifIds.map(async (id: string) => {
      return await kv.get(`notification:${id}`);
    }));

    return c.json({ notifications: notifications.filter(n => n !== null) });
  } catch (error) {
    console.log('Get notifications error:', error);
    return c.json({ error: 'Failed to get notifications' }, 500);
  }
});

// Mark notification as read
app.put('/make-server-9051de8e/notifications/:notifId/read', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const notifId = c.req.param('notifId');
  const notification = await kv.get(`notification:${notifId}`);
  
  if (!notification) return c.json({ error: 'Notification not found' }, 404);
  if (notification.userId !== userId) return c.json({ error: 'Unauthorized' }, 403);

  notification.read = true;
  await kv.set(`notification:${notifId}`, notification);

  return c.json({ success: true });
});

// Mark all notifications as read
app.put('/make-server-9051de8e/notifications/read-all', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const notifIds = await kv.get(`user:${userId}:notifications`) || [];
  await Promise.all(notifIds.map(async (id: string) => {
    const notif = await kv.get(`notification:${id}`);
    if (notif) {
      notif.read = true;
      await kv.set(`notification:${id}`, notif);
    }
  }));

  return c.json({ success: true });
});

// ============ FOLLOW ROUTES ============

// Follow/Unfollow user
app.post('/make-server-9051de8e/users/:targetUserId/follow', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const targetUserId = c.req.param('targetUserId');
  if (userId === targetUserId) return c.json({ error: 'Cannot follow yourself' }, 400);

  const followKey = `follow:${userId}:${targetUserId}`;
  const isFollowing = await kv.get(followKey);

  const currentUser = await kv.get(`user:${userId}`);
  const targetUser = await kv.get(`user:${targetUserId}`);

  if (!targetUser) return c.json({ error: 'User not found' }, 404);

  if (isFollowing) {
    // Unfollow
    await kv.del(followKey);
    if (currentUser) {
      currentUser.following = Math.max(0, (currentUser.following || 0) - 1);
      await kv.set(`user:${userId}`, currentUser);
    }
    if (targetUser) {
      targetUser.followers = Math.max(0, (targetUser.followers || 0) - 1);
      await kv.set(`user:${targetUserId}`, targetUser);
    }
  } else {
    // Follow
    await kv.set(followKey, true);
    if (currentUser) {
      currentUser.following = (currentUser.following || 0) + 1;
      await kv.set(`user:${userId}`, currentUser);
    }
    if (targetUser) {
      targetUser.followers = (targetUser.followers || 0) + 1;
      await kv.set(`user:${targetUserId}`, targetUser);
    }

    // Create notification
    const notifId = `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    await kv.set(`notification:${notifId}`, {
      id: notifId,
      userId: targetUserId,
      type: 'follow',
      fromUser: currentUser,
      read: false,
      createdAt: new Date().toISOString()
    });
    
    const userNotifs = await kv.get(`user:${targetUserId}:notifications`) || [];
    userNotifs.unshift(notifId);
    await kv.set(`user:${targetUserId}:notifications`, userNotifs);
  }

  return c.json({ following: !isFollowing });
});

// Check if following
app.get('/make-server-9051de8e/users/:targetUserId/following', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const targetUserId = c.req.param('targetUserId');
  const isFollowing = await kv.get(`follow:${userId}:${targetUserId}`) || false;

  return c.json({ following: isFollowing });
});

// ============ STORY ROUTES ============

// Create story
app.post('/make-server-9051de8e/stories', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const { imageUrl } = await c.req.json();

  const storyId = `story_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const story = {
    id: storyId,
    userId,
    imageUrl,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
  };

  await kv.set(`story:${storyId}`, story);
  
  const userStories = await kv.get(`user:${userId}:stories`) || [];
  userStories.unshift(storyId);
  await kv.set(`user:${userId}:stories`, userStories);

  return c.json({ story });
});

// Get stories
app.get('/make-server-9051de8e/stories', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const allKeys = await kv.getByPrefix('story:');
  const now = new Date();
  
  // Filter expired stories
  const activeStories = allKeys.filter((story: any) => 
    new Date(story.expiresAt) > now
  );

  // Group by user
  const storiesByUser: { [key: string]: any[] } = {};
  for (const story of activeStories) {
    if (!storiesByUser[story.userId]) {
      storiesByUser[story.userId] = [];
    }
    storiesByUser[story.userId].push(story);
  }

  // Get user data
  const storiesWithUsers = await Promise.all(
    Object.entries(storiesByUser).map(async ([userId, stories]) => {
      const user = await kv.get(`user:${userId}`);
      return { user, stories };
    })
  );

  return c.json({ stories: storiesWithUsers });
});

// ============ MESSAGING ROUTES ============

// Send message
app.post('/make-server-9051de8e/messages', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  try {
    const { recipientId, content, type = 'text' } = await c.req.json();

    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const conversationId = [userId, recipientId].sort().join('_');

    const message = {
      id: messageId,
      conversationId,
      senderId: userId,
      recipientId,
      content,
      type,
      read: false,
      reactions: [],
      createdAt: new Date().toISOString(),
    };

    await kv.set(`message:${messageId}`, message);

    // Add to conversation
    const conversationMessages = await kv.get(`conversation:${conversationId}:messages`) || [];
    conversationMessages.push(messageId);
    await kv.set(`conversation:${conversationId}:messages`, conversationMessages);

    // Update conversation metadata
    await kv.set(`conversation:${conversationId}`, {
      id: conversationId,
      participants: [userId, recipientId],
      lastMessage: content,
      lastMessageTime: new Date().toISOString(),
      unreadCount: { [recipientId]: ((await kv.get(`conversation:${conversationId}:unread:${recipientId}`)) || 0) + 1 },
    });

    // Create notification for recipient
    const notifId = `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const sender = await kv.get(`user:${userId}`);
    await kv.set(`notification:${notifId}`, {
      id: notifId,
      userId: recipientId,
      type: 'message',
      fromUser: sender,
      message: content,
      read: false,
      createdAt: new Date().toISOString()
    });

    const userNotifs = await kv.get(`user:${recipientId}:notifications`) || [];
    userNotifs.unshift(notifId);
    await kv.set(`user:${recipientId}:notifications`, userNotifs);

    return c.json({ message });
  } catch (error) {
    console.log('Send message error:', error);
    return c.json({ error: 'Failed to send message' }, 500);
  }
});

// Get conversations
app.get('/make-server-9051de8e/messages/conversations', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  try {
    const allConversations = await kv.getByPrefix('conversation:');
    const userConversations = allConversations.filter((conv: any) => 
      conv.participants && conv.participants.includes(userId) && conv.lastMessage
    );

    // Sort by last message time
    userConversations.sort((a: any, b: any) => 
      new Date(b.lastMessageTime).getTime() - new Date(a.lastMessageTime).getTime()
    );

    // Get other participant data
    const conversationsWithUsers = await Promise.all(
      userConversations.map(async (conv: any) => {
        const otherUserId = conv.participants.find((id: string) => id !== userId);
        const otherUser = await kv.get(`user:${otherUserId}`);
        const unreadCount = await kv.get(`conversation:${conv.id}:unread:${userId}`) || 0;
        return { ...conv, otherUser, unreadCount };
      })
    );

    return c.json({ conversations: conversationsWithUsers });
  } catch (error) {
    console.log('Get conversations error:', error);
    return c.json({ error: 'Failed to get conversations' }, 500);
  }
});

// Get messages in conversation
app.get('/make-server-9051de8e/messages/conversations/:conversationId', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  try {
    const conversationId = c.req.param('conversationId');
    const messageIds = await kv.get(`conversation:${conversationId}:messages`) || [];

    const messages = await Promise.all(
      messageIds.map(async (id: string) => {
        const message = await kv.get(`message:${id}`);
        if (!message) return null;
        const sender = await kv.get(`user:${message.senderId}`);
        return { ...message, sender };
      })
    );

    return c.json({ messages: messages.filter(m => m !== null) });
  } catch (error) {
    console.log('Get messages error:', error);
    return c.json({ error: 'Failed to get messages' }, 500);
  }
});

// Mark conversation as read
app.put('/make-server-9051de8e/messages/conversations/:conversationId/read', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const conversationId = c.req.param('conversationId');
  await kv.set(`conversation:${conversationId}:unread:${userId}`, 0);

  // Mark all messages as read
  const messageIds = await kv.get(`conversation:${conversationId}:messages`) || [];
  await Promise.all(messageIds.map(async (id: string) => {
    const message = await kv.get(`message:${id}`);
    if (message && message.recipientId === userId) {
      message.read = true;
      await kv.set(`message:${id}`, message);
    }
  }));

  return c.json({ success: true });
});

// React to message
app.post('/make-server-9051de8e/messages/:messageId/react', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const messageId = c.req.param('messageId');
  const { reaction } = await c.req.json();

  const message = await kv.get(`message:${messageId}`);
  if (!message) return c.json({ error: 'Message not found' }, 404);

  message.reactions = message.reactions || [];
  const existingReaction = message.reactions.find((r: any) => r.userId === userId);

  if (existingReaction) {
    existingReaction.reaction = reaction;
  } else {
    message.reactions.push({ userId, reaction });
  }

  await kv.set(`message:${messageId}`, message);
  return c.json({ reactions: message.reactions });
});

// ============ SEARCH ROUTES ============

// Search everything
app.get('/make-server-9051de8e/search', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  try {
    const query = c.req.query('q')?.toLowerCase() || '';
    const type = c.req.query('type') || 'all';

    let results: any = { users: [], posts: [], tags: [] };

    // Search users
    if (type === 'all' || type === 'users') {
      const allUsers = await kv.getByPrefix('user:');
      results.users = allUsers.filter((user: any) => 
        user.name?.toLowerCase().includes(query) ||
        user.specialization?.toLowerCase().includes(query) ||
        user.hospital?.toLowerCase().includes(query)
      ).slice(0, 20);
    }

    // Search posts
    if (type === 'all' || type === 'posts') {
      const allPosts = await kv.getByPrefix('post:');
      const matchingPosts = allPosts.filter((post: any) =>
        post.content?.toLowerCase().includes(query)
      ).slice(0, 20);

      results.posts = await Promise.all(matchingPosts.map(async (post: any) => {
        const user = await kv.get(`user:${post.userId}`);
        return { ...post, user };
      }));
    }

    // Search hashtags
    if (type === 'all' || type === 'tags') {
      if (query.startsWith('#')) {
        const tag = query.substring(1);
        const tagPosts = await kv.get(`hashtag:${tag}:posts`) || [];
        results.tags = [{ tag, postCount: tagPosts.length }];
      }
    }

    return c.json(results);
  } catch (error) {
    console.log('Search error:', error);
    return c.json({ error: 'Search failed' }, 500);
  }
});

// Get trending hashtags
app.get('/make-server-9051de8e/search/trending', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  // For demo, return some medical hashtags
  const trending = [
    { tag: 'cardiology', postCount: 245 },
    { tag: 'neurosurgery', postCount: 189 },
    { tag: 'pediatrics', postCount: 167 },
    { tag: 'radiology', postCount: 143 },
    { tag: 'oncology', postCount: 128 },
    { tag: 'medtech', postCount: 112 },
  ];

  return c.json({ trending });
});

// Get user posts
app.get('/make-server-9051de8e/users/:userId/posts', async (c) => {
  const requesterId = await verifyUser(c.req.raw);
  if (!requesterId) return c.json({ error: 'Unauthorized' }, 401);

  const userId = c.req.param('userId');
  const postIds = await kv.get(`user:${userId}:posts`) || [];

  const posts = await Promise.all(postIds.map(async (id: string) => {
    const post = await kv.get(`post:${id}`);
    if (!post) return null;
    const user = await kv.get(`user:${post.userId}`);
    const isLiked = await kv.get(`like:${requesterId}:${post.id}`) || false;
    const isSaved = await kv.get(`save:${requesterId}:${post.id}`) || false;
    return { ...post, user, isLiked, isSaved };
  }));

  return c.json({ posts: posts.filter(p => p !== null) });
});

// Get saved posts
app.get('/make-server-9051de8e/users/me/saved', async (c) => {
  const userId = await verifyUser(c.req.raw);
  if (!userId) return c.json({ error: 'Unauthorized' }, 401);

  const savedPostIds = await kv.get(`user:${userId}:saved`) || [];

  const posts = await Promise.all(savedPostIds.map(async (id: string) => {
    const post = await kv.get(`post:${id}`);
    if (!post) return null;
    const user = await kv.get(`user:${post.userId}`);
    return { ...post, user, isSaved: true };
  }));

  return c.json({ posts: posts.filter(p => p !== null) });
});

console.log('Medigram server starting...');
Deno.serve(app.fetch);