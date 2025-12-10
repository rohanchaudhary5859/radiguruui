import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authAPI, userAPI, postAPI, notificationAPI } from '../utils/api';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  specialization: string;
  hospital: string;
  bio: string;
  verified: boolean;
  followers: number;
  following: number;
  posts: number;
}

interface Post {
  id: string;
  userId: string;
  user?: User;
  content: string;
  imageUrl: string;
  type: 'post' | 'reel';
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  isLiked?: boolean;
  isSaved?: boolean;
  createdAt: string;
}

interface Notification {
  id: string;
  userId: string;
  type: 'like' | 'comment' | 'follow' | 'share';
  fromUser: User;
  postId?: string;
  comment?: string;
  read: boolean;
  createdAt: string;
}

interface AppState {
  currentUser: User | null;
  posts: Post[];
  reels: Post[];
  notifications: Notification[];
  unreadNotifications: number;
  isLoading: boolean;
}

interface AppContextType extends AppState {
  login: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string, specialization: string, hospital: string, phone?: string, avatar?: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  refreshFeed: () => Promise<void>;
  refreshReels: () => Promise<void>;
  refreshNotifications: () => Promise<void>;
  createPost: (content: string, imageUrl: string, type?: 'post' | 'reel') => Promise<void>;
  likePost: (postId: string) => Promise<void>;
  savePost: (postId: string) => Promise<void>;
  sharePost: (postId: string) => Promise<void>;
  commentOnPost: (postId: string, content: string) => Promise<void>;
  markNotificationRead: (notifId: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    currentUser: null,
    posts: [],
    reels: [],
    notifications: [],
    unreadNotifications: 0,
    isLoading: false,
  });

  // Check for existing session on mount
  useEffect(() => {
    checkSession();
  }, []);

  // Real-time polling for feed updates
  useEffect(() => {
    if (!state.currentUser) return;

    // Poll feed every 10 seconds
    const feedInterval = setInterval(() => {
      refreshFeed();
    }, 10000);

    // Poll reels every 15 seconds
    const reelsInterval = setInterval(() => {
      refreshReels();
    }, 15000);

    // Poll notifications every 30 seconds
    const notificationsInterval = setInterval(() => {
      refreshNotifications();
    }, 30000);

    return () => {
      clearInterval(feedInterval);
      clearInterval(reelsInterval);
      clearInterval(notificationsInterval);
    };
  }, [state.currentUser]);

  const checkSession = async () => {
    try {
      const session = await authAPI.getSession();
      if (session) {
        await refreshUser();
        await refreshFeed();
        await refreshNotifications();
      }
    } catch (error) {
      console.log('No active session:', error);
    }
  };

  const login = async (email: string, password: string) => {
    setState(prev => ({ ...prev, isLoading: true }));
    try {
      await authAPI.signIn(email, password);
      await refreshUser();
      await refreshFeed();
      await refreshNotifications();
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const signUp = async (email: string, password: string, name: string, specialization: string, hospital: string, phone?: string, avatar?: string) => {
    setState(prev => ({ ...prev, isLoading: true }));
    try {
      await authAPI.signUp(email, password, name, specialization, hospital, phone, avatar);
      await authAPI.signIn(email, password);
      await refreshUser();
      await refreshFeed();
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    } finally {
      setState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const logout = async () => {
    try {
      await authAPI.signOut();
      setState({
        currentUser: null,
        posts: [],
        reels: [],
        notifications: [],
        unreadNotifications: 0,
        isLoading: false,
      });
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  const refreshUser = async () => {
    try {
      const { user } = await userAPI.getMe();
      setState(prev => ({ ...prev, currentUser: user }));
    } catch (error) {
      console.error('Refresh user error:', error);
    }
  };

  const refreshFeed = async () => {
    try {
      const { posts } = await postAPI.getFeed();
      setState(prev => ({ ...prev, posts }));
    } catch (error) {
      console.error('Refresh feed error:', error);
    }
  };

  const refreshReels = async () => {
    try {
      const { reels } = await postAPI.getReels();
      setState(prev => ({ ...prev, reels }));
    } catch (error) {
      console.error('Refresh reels error:', error);
    }
  };

  const refreshNotifications = async () => {
    try {
      const { notifications } = await notificationAPI.getNotifications();
      const unread = notifications.filter((n: Notification) => !n.read).length;
      setState(prev => ({ ...prev, notifications, unreadNotifications: unread }));
    } catch (error) {
      console.error('Refresh notifications error:', error);
    }
  };

  const createPost = async (content: string, imageUrl: string, type: 'post' | 'reel' = 'post') => {
    try {
      const { post } = await postAPI.createPost(content, imageUrl, type);
      if (type === 'post') {
        setState(prev => ({ ...prev, posts: [post, ...prev.posts] }));
      } else {
        setState(prev => ({ ...prev, reels: [post, ...prev.reels] }));
      }
      await refreshUser(); // Update post count
    } catch (error) {
      console.error('Create post error:', error);
      throw error;
    }
  };

  const likePost = async (postId: string) => {
    try {
      const { liked, likes } = await postAPI.likePost(postId);
      
      // Update in posts
      setState(prev => ({
        ...prev,
        posts: prev.posts.map(p =>
          p.id === postId ? { ...p, isLiked: liked, likes } : p
        ),
        reels: prev.reels.map(r =>
          r.id === postId ? { ...r, isLiked: liked, likes } : r
        ),
      }));
    } catch (error) {
      console.error('Like post error:', error);
      throw error;
    }
  };

  const savePost = async (postId: string) => {
    try {
      const { saved, saves } = await postAPI.savePost(postId);
      
      setState(prev => ({
        ...prev,
        posts: prev.posts.map(p =>
          p.id === postId ? { ...p, isSaved: saved, saves } : p
        ),
        reels: prev.reels.map(r =>
          r.id === postId ? { ...r, isSaved: saved, saves } : r
        ),
      }));
    } catch (error) {
      console.error('Save post error:', error);
      throw error;
    }
  };

  const sharePost = async (postId: string) => {
    try {
      const { shares } = await postAPI.sharePost(postId);
      
      setState(prev => ({
        ...prev,
        posts: prev.posts.map(p =>
          p.id === postId ? { ...p, shares } : p
        ),
        reels: prev.reels.map(r =>
          r.id === postId ? { ...r, shares } : r
        ),
      }));
    } catch (error) {
      console.error('Share post error:', error);
      throw error;
    }
  };

  const commentOnPost = async (postId: string, content: string) => {
    try {
      await postAPI.commentOnPost(postId, content);
      
      // Update comment count
      setState(prev => ({
        ...prev,
        posts: prev.posts.map(p =>
          p.id === postId ? { ...p, comments: (p.comments || 0) + 1 } : p
        ),
        reels: prev.reels.map(r =>
          r.id === postId ? { ...r, comments: (r.comments || 0) + 1 } : r
        ),
      }));
    } catch (error) {
      console.error('Comment error:', error);
      throw error;
    }
  };

  const markNotificationRead = async (notifId: string) => {
    try {
      await notificationAPI.markAsRead(notifId);
      setState(prev => ({
        ...prev,
        notifications: prev.notifications.map(n =>
          n.id === notifId ? { ...n, read: true } : n
        ),
        unreadNotifications: Math.max(0, prev.unreadNotifications - 1),
      }));
    } catch (error) {
      console.error('Mark notification read error:', error);
    }
  };

  const markAllNotificationsRead = async () => {
    try {
      await notificationAPI.markAllAsRead();
      setState(prev => ({
        ...prev,
        notifications: prev.notifications.map(n => ({ ...n, read: true })),
        unreadNotifications: 0,
      }));
    } catch (error) {
      console.error('Mark all notifications read error:', error);
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
    try {
      const { user } = await userAPI.updateProfile(updates);
      setState(prev => ({ ...prev, currentUser: user }));
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  };

  const value: AppContextType = {
    ...state,
    login,
    signUp,
    logout,
    refreshUser,
    refreshFeed,
    refreshReels,
    refreshNotifications,
    createPost,
    likePost,
    savePost,
    sharePost,
    commentOnPost,
    markNotificationRead,
    markAllNotificationsRead,
    updateProfile,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}