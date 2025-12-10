import { Heart, MessageCircle, Send, Bookmark, MoreVertical, Share2, Eye } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { useApp } from '../contexts/AppContext';
import { toast } from 'sonner';

interface Modern3DPostCardProps {
  id: string;
  user?: {
    name: string;
    avatar: string;
    specialization: string;
    verified?: boolean;
  };
  content: string;
  imageUrl: string;
  likes: number;
  comments: number;
  shares?: number;
  saves: number;
  isLiked?: boolean;
  isSaved?: boolean;
  createdAt: string;
  onLike?: () => void;
  onSave?: () => void;
  onComment?: () => void;
}

export function Modern3DPostCard({
  id,
  user,
  content,
  imageUrl,
  likes,
  comments,
  shares = 0,
  saves,
  isLiked: initialIsLiked = false,
  isSaved: initialIsSaved = false,
  createdAt,
  onLike,
  onSave,
  onComment,
}: Modern3DPostCardProps) {
  const { likePost, savePost, sharePost } = useApp();
  const [showLikeAnimation, setShowLikeAnimation] = useState(false);
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [isSaved, setIsSaved] = useState(initialIsSaved);
  const [localLikes, setLocalLikes] = useState(likes);
  const [localSaves, setLocalSaves] = useState(saves);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const handleLike = async () => {
    try {
      await likePost(id);
      setIsLiked(!isLiked);
      setLocalLikes(prev => isLiked ? prev - 1 : prev + 1);
      if (!isLiked) {
        setShowLikeAnimation(true);
        setTimeout(() => setShowLikeAnimation(false), 1000);
      }
    } catch (error) {
      toast.error('Failed to like post');
    }
  };

  const handleSave = async () => {
    try {
      await savePost(id);
      setIsSaved(!isSaved);
      setLocalSaves(prev => isSaved ? prev - 1 : prev + 1);
      toast.success(isSaved ? 'Post unsaved' : 'Post saved!');
    } catch (error) {
      toast.error('Failed to save post');
    }
  };

  const handleShare = async () => {
    try {
      await sharePost(id);
      // Copy link to clipboard
      const url = `${window.location.origin}/post/${id}`;
      await navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard!');
    } catch (error) {
      toast.error('Failed to share post');
    }
  };

  const handleDoubleClick = () => {
    if (!isLiked) {
      handleLike();
    }
  };

  return (
    <motion.div
      className="relative mb-6 mx-4"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 15 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="relative bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-2xl"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          x.set((e.clientX - centerX) / 10);
          y.set((e.clientY - centerY) / 10);
        }}
        onMouseLeave={() => {
          x.set(0);
          y.set(0);
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Glassmorphic Header */}
        <div className="absolute top-0 left-0 right-0 z-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-white/20">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Avatar className="w-12 h-12 ring-2 ring-primary/20 ring-offset-2">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback>{user?.name?.[0] || 'U'}</AvatarFallback>
                </Avatar>
              </motion.div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm text-gray-900 dark:text-white">{user?.name || 'Unknown'}</h3>
                  {user?.verified && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.2 }}
                    >
                      <Badge className="bg-secondary text-white text-xs px-1.5 py-0">✓</Badge>
                    </motion.div>
                  )}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">{user?.specialization || ''}</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
            >
              <MoreVertical className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            </motion.button>
          </div>
        </div>

        {/* Image with 3D effect */}
        <div
          className="relative w-full aspect-[4/3] bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden cursor-pointer mt-[72px]"
          onDoubleClick={handleDoubleClick}
        >
          <motion.img
            src={imageUrl}
            alt="Post"
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />

          {/* Like Animation */}
          {showLikeAnimation && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: [0, 1.2, 1], opacity: [1, 1, 0] }}
              transition={{ duration: 0.6 }}
            >
              <Heart className="w-24 h-24 text-white fill-accent drop-shadow-2xl" />
            </motion.div>
          )}

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        </div>

        {/* Actions & Content */}
        <div className="p-4 relative" style={{ transform: "translateZ(20px)" }}>
          {/* Action Buttons */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1">
              <motion.button
                onClick={handleLike}
                className="p-2.5 hover:bg-accent/10 rounded-full transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <motion.div
                  animate={isLiked ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <Heart
                    className={`w-7 h-7 transition-all ${isLiked ? 'text-accent fill-accent' : 'text-gray-700 dark:text-gray-300'}`}
                  />
                </motion.div>
              </motion.button>
              <span className="text-sm text-gray-900 dark:text-white ml-1">{localLikes}</span>

              <motion.button
                onClick={onComment}
                className="p-2.5 hover:bg-primary/10 rounded-full transition-colors ml-2"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <MessageCircle className="w-7 h-7 text-gray-700 dark:text-gray-300" />
              </motion.button>
              <span className="text-sm text-gray-900 dark:text-white ml-1">{comments}</span>

              <motion.button
                onClick={handleShare}
                className="p-2.5 hover:bg-primary/10 rounded-full transition-colors ml-2"
                whileHover={{ scale: 1.1, rotate: -15 }}
                whileTap={{ scale: 0.9 }}
              >
                <Share2 className="w-7 h-7 text-gray-700 dark:text-gray-300" />
              </motion.button>
            </div>

            <motion.button
              onClick={handleSave}
              className="p-2.5 hover:bg-primary/10 rounded-full transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                animate={isSaved ? { scale: [1, 1.3, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                <Bookmark
                  className={`w-7 h-7 transition-all ${isSaved ? 'text-primary fill-primary' : 'text-gray-700 dark:text-gray-300'}`}
                />
              </motion.div>
            </motion.button>
          </div>

          {/* Stats Pills */}
          <div className="flex gap-2 mb-3">
            <motion.div
              className="px-3 py-1 bg-accent/10 rounded-full"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-xs text-accent">{localSaves} saves</span>
            </motion.div>
            <motion.div
              className="px-3 py-1 bg-primary/10 rounded-full"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-xs text-primary">{shares} shares</span>
            </motion.div>
          </div>

          {/* Caption */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-sm text-gray-900 dark:text-white leading-relaxed mb-2">
              <span className="mr-2">{user?.name || 'Unknown'}</span>
              <span className="text-gray-700 dark:text-gray-300">{content}</span>
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{getTimeAgo(createdAt)}</p>
          </motion.div>
        </div>

        {/* 3D Lighting Effect */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </motion.div>
    </motion.div>
  );
}