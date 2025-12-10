import { Heart, MessageCircle, Send, Bookmark, MoreVertical } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PostCardProps {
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
}

export function PostCard({ author, timestamp, caption, image, likes, comments }: PostCardProps) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showFullCaption, setShowFullCaption] = useState(false);

  const toggleLike = () => setLiked(!liked);
  const toggleSave = () => setSaved(!saved);

  return (
    <div className="bg-white rounded-2xl shadow-md mb-6 overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar className="w-12 h-12 ring-1 ring-gray-200">
            <AvatarImage src={author.avatar} />
            <AvatarFallback>{author.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold">{author.name}</span>
              {author.verified && (
                <span className="text-[#2B7FBD] text-xs font-bold">✓</span>
              )}
            </div>
            <p className="text-xs text-gray-500">{author.specialization}</p>
          </div>
        </div>
        <button className="text-gray-500 hover:text-gray-700 transition">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      {/* Image */}
      <div className="w-full aspect-square bg-gray-100 relative group overflow-hidden">
        <motion.img
          src={image}
          alt="Post"
          className="w-full h-full object-cover transition-transform duration-300"
          whileHover={{ scale: 1.05 }}
        />
      </div>

      {/* Actions */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <motion.button
              onClick={toggleLike}
              whileTap={{ scale: 0.9 }}
            >
              <Heart
                className={`w-6 h-6 cursor-pointer transition-colors ${
                  liked ? 'text-red-500' : 'text-gray-800'
                }`}
                fill={liked ? '#ef4444' : 'none'}
              />
            </motion.button>
            <motion.button whileTap={{ scale: 0.9 }}>
              <MessageCircle className="w-6 h-6 text-gray-800 cursor-pointer" />
            </motion.button>
            <motion.button whileTap={{ scale: 0.9 }}>
              <Send className="w-6 h-6 text-gray-800 cursor-pointer" />
            </motion.button>
          </div>
          <motion.button onClick={toggleSave} whileTap={{ scale: 0.9 }}>
            <Bookmark
              className={`w-6 h-6 cursor-pointer transition-colors ${
                saved ? 'text-[#2B7FBD]' : 'text-gray-800'
              }`}
              fill={saved ? '#2B7FBD' : 'none'}
            />
          </motion.button>
        </div>

        {/* Likes */}
        <motion.p
          key={liked ? likes + 1 : likes}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="text-sm font-semibold mb-2"
        >
          {liked ? likes + 1 : likes} likes
        </motion.p>

        {/* Caption */}
        <p className="text-sm mb-2">
          <span className="font-semibold mr-2">{author.name}</span>
          <span className="text-gray-700">
            {showFullCaption ? caption : caption.length > 80 ? caption.slice(0, 80) + '...' : caption}
          </span>
          {caption.length > 80 && (
            <button
              onClick={() => setShowFullCaption(!showFullCaption)}
              className="text-gray-500 ml-1 hover:underline text-xs"
            >
              {showFullCaption ? 'Show less' : 'Read more'}
            </button>
          )}
        </p>

        {/* Comments preview */}
        {comments > 0 && (
          <button className="text-sm text-gray-500 hover:underline mb-2">
            View all {comments} comments
          </button>
        )}

        {/* Timestamp */}
        <p className="text-xs text-gray-400">{timestamp}</p>
      </div>
    </div>
  );
}
