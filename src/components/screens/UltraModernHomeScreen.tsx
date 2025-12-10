import { useEffect } from 'react';
import { Search, Bell } from 'lucide-react';
import { motion } from 'motion/react';
import logo from 'figma:asset/6aad2abc5e6ddca6770248ddcce043d07149062b.png';
import { Modern3DPostCard } from '../Modern3DPostCard';
import { ModernStoryCircle } from '../ModernStoryCircle';
import { useApp } from '../../contexts/AppContext';
import { FloatingCreateButton } from '../FloatingCreateButton';

interface UltraModernHomeScreenProps {
  onNavigate: (screen: string) => void;
}

export function UltraModernHomeScreen({ onNavigate }: UltraModernHomeScreenProps) {
  const { posts, unreadNotifications, refreshFeed, currentUser } = useApp();

  useEffect(() => {
    // Load posts when screen opens
    refreshFeed();
  }, []);

  const stories = [
    {
      name: 'Your Story',
      avatar:
        currentUser?.avatar ||
        'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=200&h=200&fit=crop',
      isActive: false,
      isOwn: true,
    },
    {
      name: 'Dr. Sarah',
      avatar:
        'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=200&h=200&fit=crop',
      isActive: true,
      isOwn: false,
    },
    {
      name: 'Dr. Michael',
      avatar:
        'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
      isActive: true,
      isOwn: false,
    },
    {
      name: 'Dr. Emily',
      avatar:
        'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop',
      isActive: true,
      isOwn: false,
    },
    {
      name: 'Dr. James',
      avatar:
        'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop',
      isActive: true,
      isOwn: false,
    },
  ];

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 pb-[120px]">
      {/* ================= TOP BAR ================= */}
      <motion.div
        className="sticky top-0 z-40 backdrop-blur-2xl bg-white/70 dark:bg-gray-900/70 border-b border-gray-200/50 dark:border-gray-700/50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 15 }}
      >
        <div className="max-w-md mx-auto flex items-center justify-between px-5 py-4">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <img src={logo} alt="Medigram" className="h-8" />
          </motion.div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <motion.button
              onClick={() => onNavigate('search')}
              className="p-2.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-colors"
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
            >
              <Search className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </motion.button>

            <motion.button
              onClick={() => onNavigate('notifications')}
              className="relative p-2.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Bell className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              {unreadNotifications > 0 && (
                <motion.span
                  className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-accent to-accent/80 rounded-full text-[10px] text-white flex items-center justify-center shadow-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500 }}
                >
                  {unreadNotifications}
                </motion.span>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* ================= STORIES ================= */}
      <motion.div
        className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 py-6 px-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="max-w-md mx-auto overflow-x-auto scrollbar-hide">
          <div className="flex gap-5 pb-2">
            {stories.map((story, index) => (
              <ModernStoryCircle key={index} {...story} index={index} />
            ))}
          </div>
        </div>
      </motion.div>

      {/* ================= POSTS FEED ================= */}
      <div className="max-w-md mx-auto pt-6 space-y-0 px-4">
        {posts.map((post) => (
          <Modern3DPostCard
            key={post.id}
            {...post}
            onLike={() => {}}
            onSave={() => {}}
            onComment={() => {}}
          />
        ))}
      </div>

      {/* ✅ FIXED FLOATING CREATE BUTTON (Mobile Safe) */}
      <motion.div
        className="fixed right-5 bottom-[calc(env(safe-area-inset-bottom)+80px)] z-[60] flex items-center justify-center"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <FloatingCreateButton
          onClick={() => onNavigate('createPost')}
          hidden={false}
        />
      </motion.div>
    </div>
  );
}