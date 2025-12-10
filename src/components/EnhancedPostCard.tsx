import { Heart, MessageCircle, Send, Bookmark, MoreVertical } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { useState } from 'react';
import { motion } from 'motion/react';

interface EnhancedPostCardProps {
  author: {
    name: string;
    avatar: string;
    specialization: string;
    verified?: boolean;
  };
  timestamp: string;
  caption: string;
  image: string;
  likes: number;
  comments: number;
  isFeatured?: boolean;
}

export function EnhancedPostCard({ 
  author, 
  timestamp, 
  caption, 
  image, 
  likes, 
  comments,
  isFeatured = false
}: EnhancedPostCardProps) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);

  const handleDoubleClick = () => {
    if (!liked) {
      setLiked(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 mb-4 mx-3 overflow-hidden ${
        isFeatured ? 'ring-2 ring-primary/20' : ''
      }`}
      onMouseEnter={() => setShowQuickActions(true)}
      onMouseLeave={() => setShowQuickActions(false)}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar className="w-11 h-11 ring-2 ring-primary/10">
            <AvatarImage src={author.avatar} />
            <AvatarFallback>{author.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-900">{author.name}</span>
              {author.verified && (
                <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-white text-[10px]">✓</span>
                </div>
              )}
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary text-xs px-2 py-0 h-5">
              {author.specialization}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">{timestamp}</span>
          <button className="text-gray-500">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Image */}
      <div 
        className="w-full aspect-[4/3] bg-gray-100 relative overflow-hidden cursor-pointer"
        onDoubleClick={handleDoubleClick}
      >
        <img src={image} alt="Post" className="w-full h-full object-cover" />
        {showQuickActions && (
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-r-xl p-2 flex flex-col gap-2 shadow-lg"
          >
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <MessageCircle className="w-5 h-5 text-gray-700" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bookmark className="w-5 h-5 text-gray-700" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Actions & Content */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <button onClick={() => setLiked(!liked)} className="flex items-center gap-1.5">
              <Heart
                className={`w-6 h-6 transition-all ${liked ? 'text-accent scale-110' : 'text-gray-700'}`}
                fill={liked ? '#FF6B6B' : 'none'}
              />
              <span className="text-sm text-gray-800">{liked ? likes + 1 : likes}</span>
            </button>
            <button className="flex items-center gap-1.5">
              <MessageCircle className="w-6 h-6 text-gray-700" />
              <span className="text-sm text-gray-800">{comments}</span>
            </button>
            <button>
              <Send className="w-6 h-6 text-gray-700" />
            </button>
          </div>
          <button onClick={() => setSaved(!saved)}>
            <Bookmark
              className={`w-6 h-6 transition-all ${saved ? 'text-primary' : 'text-gray-700'}`}
              fill={saved ? '#007AFF' : 'none'}
            />
          </button>
        </div>

        {/* Caption */}
        <p className="text-sm text-gray-800 leading-relaxed">
          <span className="mr-2">{author.name}</span>
          <span className="text-gray-600">{caption}</span>
        </p>
      </div>
    </motion.div>
  );
}
