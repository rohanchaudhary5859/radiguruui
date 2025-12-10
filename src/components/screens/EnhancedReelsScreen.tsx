import { useState } from 'react';
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '../ui/badge';

interface Reel {
  id: number;
  author: {
    name: string;
    avatar: string;
    specialization: string;
  };
  video: string;
  caption: string;
  hashtags: string[];
  likes: number;
  comments: number;
  isCaseStudy?: boolean;
  caseNotes?: string[];
}

export function EnhancedReelsScreen() {
  const [currentReel, setCurrentReel] = useState(0);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState<{ [key: number]: boolean }>({});
  const [showCaseNotes, setShowCaseNotes] = useState(false);

  const reels: Reel[] = [
    {
      id: 1,
      author: {
        name: 'Dr. Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=100&h=100&fit=crop',
        specialization: 'Cardiology',
      },
      video: 'https://images.unsplash.com/photo-1564732122118-d9584c2b66dc?w=400&h=800&fit=crop',
      caption: 'Quick tips on maintaining heart health 💙',
      hashtags: ['Cardiology', 'HeartHealth', 'TipOfTheDay'],
      likes: 1245,
      comments: 89,
      isCaseStudy: true,
      caseNotes: [
        'Patient: 56 y/o male',
        'Diagnosis: CAD with stable angina',
        'Treatment: Angioplasty + stent placement',
        'Outcome: Successful, patient stable',
      ],
    },
    // ...other reels
  ];

  const handleSwipe = (direction: 'up' | 'down') => {
    if (direction === 'up' && currentReel < reels.length - 1) {
      setCurrentReel(currentReel + 1);
      setShowCaseNotes(false);
    } else if (direction === 'down' && currentReel > 0) {
      setCurrentReel(currentReel - 1);
      setShowCaseNotes(false);
    }
  };

  const toggleLike = (reelId: number) => {
    setLiked({ ...liked, [reelId]: !liked[reelId] });
  };

  const reel = reels[currentReel];

  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      {/* Video */}
      <div className="relative w-full h-full">
        <img
          src={reel.video}
          alt="Reel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
      </div>

      {/* Top Controls */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-20">
        <span className="text-white font-semibold text-lg">Reels</span>
        <button
          onClick={() => setMuted(!muted)}
          className="p-2 bg-black/30 backdrop-blur-md rounded-full"
        >
          {muted ? (
            <VolumeX className="w-5 h-5 text-white" />
          ) : (
            <Volume2 className="w-5 h-5 text-white" />
          )}
        </button>
      </div>

      {/* Right Actions */}
      <div className="absolute right-4 bottom-32 flex flex-col items-center gap-4 z-20">
        {/* Like */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => toggleLike(reel.id)}
          className="flex flex-col items-center"
        >
          <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg">
            <Heart
              className={`w-6 h-6 ${liked[reel.id] ? 'text-red-500' : 'text-white'}`}
              fill={liked[reel.id] ? '#FF6B6B' : 'none'}
            />
          </div>
          <span className="text-white text-xs mt-1">
            {liked[reel.id] ? reel.likes + 1 : reel.likes}
          </span>
        </motion.button>

        {/* Comments */}
        <motion.button whileTap={{ scale: 0.85 }} className="flex flex-col items-center">
          <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <span className="text-white text-xs mt-1">{reel.comments}</span>
        </motion.button>

        {/* Share */}
        <motion.button whileTap={{ scale: 0.85 }} className="flex flex-col items-center">
          <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg">
            <Send className="w-6 h-6 text-white" />
          </div>
        </motion.button>

        {/* Bookmark */}
        <motion.button whileTap={{ scale: 0.85 }} className="flex flex-col items-center">
          <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg">
            <Bookmark className="w-6 h-6 text-white" />
          </div>
        </motion.button>

        {/* Case Study */}
        {reel.isCaseStudy && (
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setShowCaseNotes(!showCaseNotes)}
            className="flex flex-col items-center"
          >
            <div className="w-14 h-14 bg-gradient-to-tr from-blue-400 to-purple-500 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-xs font-bold">CS</span>
            </div>
            <span className="text-white text-xs mt-1">Notes</span>
          </motion.button>
        )}
      </div>

      {/* Case Notes Overlay */}
      <AnimatePresence>
        {showCaseNotes && reel.caseNotes && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className="absolute right-20 bottom-32 bg-white/95 backdrop-blur-lg rounded-2xl p-5 w-64 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-semibold text-gray-900">Case Study Notes</h3>
              <button onClick={() => setShowCaseNotes(false)}>
                <span className="text-gray-500 text-xl">×</span>
              </button>
            </div>
            <div className="space-y-2">
              {reel.caseNotes.map((note, index) => (
                <p key={index} className="text-xs text-gray-700 leading-relaxed">
                  • {note}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Info Panel */}
      <motion.div
        drag="y"
        dragConstraints={{ top: -180, bottom: 0 }}
        dragElastic={0.2}
        className="absolute bottom-0 left-0 right-0 z-20"
      >
        <div className="bg-gradient-to-t from-black/95 to-transparent backdrop-blur-md rounded-t-3xl p-5 pt-8">
          <div className="flex justify-center mb-3">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-1 bg-white/40 rounded-full"
            />
          </div>

          <div className="flex items-center gap-3 mb-3">
            <Avatar className="w-12 h-12 ring-2 ring-white/30">
              <AvatarImage src={reel.author.avatar} />
              <AvatarFallback>{reel.author.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-white font-medium text-sm">{reel.author.name}</p>
              <Badge className="bg-white/20 text-white text-xs px-2 py-0 h-5 mt-0.5">
                {reel.author.specialization}
              </Badge>
            </div>
            <Button size="sm" className="bg-gradient-to-tr from-blue-400 to-purple-500 text-white rounded-full px-6 shadow-lg">
              Follow
            </Button>
          </div>

          <p className="text-white text-sm mb-2">{reel.caption}</p>
          <div className="flex flex-wrap gap-2">
            {reel.hashtags.map((tag, index) => (
              <span key={index} className="text-blue-400 text-xs">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Reel Indicators */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-2 flex gap-1 z-20">
        {reels.map((_, index) => (
          <div
            key={index}
            className={`transition-all w-1 h-1 rounded-full ${
              index === currentReel ? 'bg-white w-6' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Swipe Overlay */}
      <div
        className="absolute top-0 left-0 w-full h-full"
        onClick={(e) => {
          const y = e.nativeEvent.offsetY;
          const h = window.innerHeight;
          if (y < h / 2) handleSwipe('down');
          else handleSwipe('up');
        }}
      />
    </div>
  );
}
