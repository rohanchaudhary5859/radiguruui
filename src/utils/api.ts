import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './supabase/info';

// Configure API base URL - use environment variable or default to local server
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const supabaseUrl = `https://${projectId}.supabase.co`;
const supabase = createClient(supabaseUrl, publicAnonKey);

// Get auth token from localStorage
function getAuthToken(): string | null {
  return localStorage.getItem('medigram_token') || null;
}

// Store auth token
function setAuthToken(token: string) {
  localStorage.setItem('medigram_token', token);
}

// Clear auth token
function clearAuthToken() {
  localStorage.removeItem('medigram_token');
}

// Helper to get auth headers
async function getAuthHeaders() {
  const token = getAuthToken();
  if (token) {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    };
  }

  const { data: { session } } = await supabase.auth.getSession();
  const authToken = session?.access_token || publicAnonKey;

  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${authToken}`,
  };
}

// Helper for API calls
async function apiCall(endpoint: string, options: RequestInit = {}) {
  const headers = await getAuthHeaders();
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: { ...headers, ...options.headers },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  return response.json();
}

// ============ AUTH API ============
export const authAPI = {
  async signUp(email: string, password: string, name: string, specialization: string, hospital: string, phone?: string, avatar?: string) {
    try {
      const response = await fetch(`${API_BASE}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name, specialization, hospital, phone, avatar }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Sign up failed');
      }

      const data = await response.json();
      if (data.token) {
        setAuthToken(data.token);
      }

      return data;
    } catch (error: any) {
      throw new Error(error.message || 'Sign up failed');
    }
  },

  async signIn(email: string, password: string) {
    try {
      const response = await fetch(`${API_BASE}/auth/signin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Sign in failed');
      }

      const data = await response.json();
      if (data.token) {
        setAuthToken(data.token);
      }

      return data;
    } catch (error: any) {
      throw new Error(error.message || 'Sign in failed');
    }
  },

  async signInWithGoogle() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) throw error;
    return data;
  },

  async resetPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) throw error;
  },

  async signOut() {
    clearAuthToken();
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async getSession() {
    const token = getAuthToken();
    if (token) {
      try {
        const response = await apiCall('/users/me');
        return { user: response.user };
      } catch {
        clearAuthToken();
        return null;
      }
    }

    const { data: { session } } = await supabase.auth.getSession();
    return session;
  },
};

// ============ USER API ============
export const userAPI = {
  async getMe() {
    return apiCall('/users/me');
  },

  async getUserById(userId: string) {
    return apiCall(`/users/${userId}`);
  },

  async updateProfile(updates: any) {
    return apiCall('/users/me', {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  async followUser(userId: string) {
    return apiCall(`/users/${userId}/follow`, { method: 'POST' });
  },

  async checkFollowing(userId: string) {
    return apiCall(`/users/${userId}/following`);
  },

  async getUserPosts(userId: string) {
    return apiCall(`/users/${userId}/posts`);
  },

  async getSavedPosts() {
    return apiCall('/users/me/saved');
  },

  async searchUsers(query: string) {
    return apiCall(`/search/users?q=${encodeURIComponent(query)}`);
  },
};

// ============ POST API ============
export const postAPI = {
  async createPost(content: string, imageUrl: string, type: 'post' | 'reel' = 'post') {
    return apiCall('/posts', {
      method: 'POST',
      body: JSON.stringify({ content, imageUrl, type }),
    });
  },

  async getFeed() {
    return apiCall('/posts/feed');
  },

  async getReels() {
    return apiCall('/posts/reels');
  },

  async getPostById(postId: string) {
    return apiCall(`/posts/${postId}`);
  },

  async likePost(postId: string) {
    return apiCall(`/posts/${postId}/like`, { method: 'POST' });
  },

  async savePost(postId: string) {
    return apiCall(`/posts/${postId}/save`, { method: 'POST' });
  },

  async sharePost(postId: string) {
    return apiCall(`/posts/${postId}/share`, { method: 'POST' });
  },

  async commentOnPost(postId: string, content: string) {
    return apiCall(`/posts/${postId}/comment`, {
      method: 'POST',
      body: JSON.stringify({ content }),
    });
  },

  async getComments(postId: string) {
    return apiCall(`/posts/${postId}/comments`);
  },

  async deletePost(postId: string) {
    return apiCall(`/posts/${postId}`, { method: 'DELETE' });
  },

  async searchPosts(query: string) {
    return apiCall(`/search/posts?q=${encodeURIComponent(query)}`);
  },
};

// ============ STORY API ============
export const storyAPI = {
  async createStory(imageUrl: string) {
    return apiCall('/stories', {
      method: 'POST',
      body: JSON.stringify({ imageUrl }),
    });
  },

  async getStories() {
    return apiCall('/stories');
  },

  async viewStory(storyId: string) {
    return apiCall(`/stories/${storyId}/view`, { method: 'POST' });
  },
};

// ============ NOTIFICATION API ============
export const notificationAPI = {
  async getNotifications() {
    return apiCall('/notifications');
  },

  async markAsRead(notifId: string) {
    return apiCall(`/notifications/${notifId}/read`, { method: 'PUT' });
  },

  async markAllAsRead() {
    return apiCall('/notifications/read-all', { method: 'PUT' });
  },

  async deleteNotification(notifId: string) {
    return apiCall(`/notifications/${notifId}`, { method: 'DELETE' });
  },
};

// ============ MESSAGING API ============
export const messagingAPI = {
  async getConversations() {
    return apiCall('/messages/conversations');
  },

  async getMessages(conversationId: string) {
    return apiCall(`/messages/conversations/${conversationId}`);
  },

  async sendMessage(recipientId: string, content: string, type: 'text' | 'image' = 'text') {
    return apiCall('/messages', {
      method: 'POST',
      body: JSON.stringify({ recipientId, content, type }),
    });
  },

  async markConversationRead(conversationId: string) {
    return apiCall(`/messages/conversations/${conversationId}/read`, { method: 'PUT' });
  },

  async deleteMessage(messageId: string) {
    return apiCall(`/messages/${messageId}`, { method: 'DELETE' });
  },

  async reactToMessage(messageId: string, reaction: string) {
    return apiCall(`/messages/${messageId}/react`, {
      method: 'POST',
      body: JSON.stringify({ reaction }),
    });
  },
};

// ============ SEARCH API ============
export const searchAPI = {
  async search(query: string, type: 'all' | 'users' | 'posts' | 'tags' = 'all') {
    return apiCall(`/search?q=${encodeURIComponent(query)}&type=${type}`);
  },

  async getTrending() {
    return apiCall('/search/trending');
  },

  async getHashtag(tag: string) {
    return apiCall(`/search/hashtag/${encodeURIComponent(tag)}`);
  },
};
