import { motion } from 'motion/react';

interface HexagonalStoryProps {
  avatar?: string;
  name: string;
  isActive?: boolean;
  index: number;
}

export function HexagonalStory({ avatar, name, isActive = false, index }: HexagonalStoryProps) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ delay: index * 0.05, type: 'spring', stiffness: 300 }}
      className="flex flex-col items-center gap-2 flex-shrink-0 cursor-pointer"
    >
      <div className="relative w-20 h-20">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#FF6B6B', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#FFD93D', stopOpacity: 1 }} />
            </linearGradient>
            <clipPath id={`hexClip-${index}`}>
              <polygon points="50 1 95 25 95 75 50 99 5 75 5 25" />
            </clipPath>
          </defs>

          {/* Outer hexagon gradient border */}
          <polygon
            points="50 1 95 25 95 75 50 99 5 75 5 25"
            fill={isActive ? `url(#gradient-${index})` : '#E5E7EB'}
            className="transition-all duration-300"
            stroke={isActive ? '#fff' : 'transparent'}
            strokeWidth={2}
          />

          {/* Inner hexagon */}
          <polygon
            points="50 4 92 26 92 74 50 96 8 74 8 26"
            fill="white"
            className="shadow-inner"
          />
        </svg>

        {/* Avatar inside */}
        <div className="absolute inset-0 p-1.5 flex items-center justify-center">
          <div
            className="w-full h-full overflow-hidden rounded-lg"
            style={{ clipPath: 'polygon(50% 2%, 93% 27%, 93% 73%, 50% 98%, 7% 73%, 7% 27%)' }}
          >
            {avatar ? (
              <img
                src={avatar}
                alt={name}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-purple-200 to-pink-200" />
            )}
          </div>
        </div>
      </div>

      <span className="text-xs text-gray-800 font-medium max-w-[70px] text-center truncate">
        {name}
      </span>
    </motion.button>
  );
}
