import { useState } from 'react';
import { SplashScreen } from './components/screens/SplashScreen';
import { LoginScreen } from './components/screens/LoginScreen';
import { SignUpScreen } from './components/screens/SignUpScreen';
import { ForgotPasswordScreen } from './components/screens/ForgotPasswordScreen';
import { UltraModernHomeScreen } from './components/screens/UltraModernHomeScreen';
import { EnhancedReelsScreen } from './components/screens/EnhancedReelsScreen';
import { EnhancedSearchScreen } from './components/screens/EnhancedSearchScreen';
import { MessagingScreen } from './components/screens/MessagingScreen';
import { EnhancedChatScreen } from './components/screens/EnhancedChatScreen';
import { EnhancedProfileScreen } from './components/screens/EnhancedProfileScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { NotificationsScreen } from './components/screens/NotificationsScreen';
import { UltraModernBottomNav } from './components/UltraModernBottomNav';
import { CreatePostModal } from './components/CreatePostModal';
import { AppProvider, useApp } from './contexts/AppContext';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';
import { authAPI } from './utils/api';

type Screen = 
  | 'splash' 
  | 'login' 
  | 'signup' 
  | 'forgot-password' 
  | 'home' 
  | 'reels' 
  | 'search' 
  | 'messages' 
  | 'chat'
  | 'profile' 
  | 'settings'
  | 'notifications';

function AppContent() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createModalType, setCreateModalType] = useState<'post' | 'reel'>('post');
  const { currentUser, login: contextLogin, signUp: contextSignUp, logout: contextLogout } = useApp();
  const isAuthenticated = !!currentUser;

  // Handle splash screen completion
  const handleSplashComplete = () => {
    setCurrentScreen('login');
  };

  // Handle login
  const handleLogin = async (email: string, password: string) => {
    try {
      await contextLogin(email, password);
      toast.success('Welcome back!');
      setCurrentScreen('home');
    } catch (error: any) {
      toast.error(error.message || 'Login failed. Please try again.');
      throw error;
    }
  };

  // Handle signup
  const handleSignUp = async (email: string, password: string, name: string, specialization: string, hospital: string, phone: string, avatar: string) => {
    try {
      await contextSignUp(email, password, name, specialization, hospital, phone, avatar);
      toast.success('Account created successfully!');
      setCurrentScreen('home');
    } catch (error: any) {
      toast.error(error.message || 'Sign up failed. Please try again.');
      throw error;
    }
  };

  // Handle Google login
  const handleGoogleLogin = async () => {
    try {
      await authAPI.signInWithGoogle();
      toast.success('Signing in with Google...');
    } catch (error: any) {
      toast.error(error.message || 'Google sign in failed');
    }
  };

  // Handle forgot password
  const handleForgotPassword = async (email: string) => {
    try {
      await authAPI.resetPassword(email);
    } catch (error: any) {
      toast.error(error.message || 'Failed to send reset email');
      throw error;
    }
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      await contextLogout();
      toast.success('Logged out successfully');
      setCurrentScreen('login');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  // Handle navigation between main tabs
  const handleTabChange = (tab: string) => {
    if (tab === 'create') {
      setCreateModalType('post');
      setShowCreateModal(true);
      return;
    }
    
    const screenMap: { [key: string]: Screen } = {
      home: 'home',
      search: 'search',
      messages: 'messages',
      profile: 'profile',
    };
    
    setCurrentScreen(screenMap[tab] || 'home');
  };

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={handleSplashComplete} />;
      
      case 'login':
        return (
          <LoginScreen
            onLogin={handleLogin}
            onSignUp={() => setCurrentScreen('signup')}
            onForgotPassword={() => setCurrentScreen('forgot-password')}
            onGoogleLogin={handleGoogleLogin}
          />
        );
      
      case 'signup':
        return (
          <SignUpScreen
            onBack={() => setCurrentScreen('login')}
            onSignUp={handleSignUp}
          />
        );
      
      case 'forgot-password':
        return (
          <ForgotPasswordScreen
            onBack={() => setCurrentScreen('login')}
            onSubmit={handleForgotPassword}
          />
        );
      
      case 'home':
        return <UltraModernHomeScreen onNavigate={setCurrentScreen} />;
      
      case 'reels':
        return <EnhancedReelsScreen />;
      
      case 'search':
        return <EnhancedSearchScreen />;
      
      case 'messages':
        return <MessagingScreen onOpenChat={() => setCurrentScreen('chat')} />;
      
      case 'chat':
        return <EnhancedChatScreen onBack={() => setCurrentScreen('messages')} />;
      
      case 'profile':
        return <EnhancedProfileScreen onNavigate={setCurrentScreen} />;
      
      case 'notifications':
        return <NotificationsScreen onBack={() => setCurrentScreen('home')} />;
      
      case 'settings':
        return (
          <SettingsScreen
            onBack={() => setCurrentScreen('profile')}
            onLogout={handleLogout}
            onEditProfile={() => {
              toast.info('Profile editing will open here');
              // In a real app, this would open an edit profile modal
            }}
            onChangePassword={() => {
              toast.info('Password change will open here');
              // In a real app, this would open a password change modal
            }}
            onOpenLink={(link) => {
              toast.info(`Opening ${link}`);
              // In a real app, this would navigate to the respective page
            }}
          />
        );
      
      default:
        return <UltraModernHomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  // Determine which screens should show bottom navigation
  const showBottomNav = isAuthenticated && 
    !['splash', 'login', 'signup', 'forgot-password', 'chat', 'settings', 'reels', 'notifications'].includes(currentScreen);

  // Get active tab for bottom navigation
  const getActiveTab = () => {
    const tabMap: { [key in Screen]?: string } = {
      home: 'home',
      search: 'search',
      messages: 'messages',
      profile: 'profile',
    };
    return tabMap[currentScreen] || 'home';
  };

  return (
    <div className="relative min-h-screen bg-muted">
      {renderScreen()}
      {showBottomNav && (
        <UltraModernBottomNav
          activeTab={getActiveTab()}
          onTabChange={handleTabChange}
        />
      )}
      <CreatePostModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        type={createModalType}
      />
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}