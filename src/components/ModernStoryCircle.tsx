import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

interface ModernStoryCircleProps {
  name: string;
  avatar: string;
  isActive: boolean;
  isOwn?: boolean;
  index: number;
}

export function ModernStoryCircle({ name, avatar, isActive, isOwn, index }: ModernStoryCircleProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-2 cursor-pointer flex-shrink-0"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: index * 0.05,
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="relative">
        {/* Animated Gradient Ring */}
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4, #45B7D1, #FF6B6B)',
              backgroundSize: '300% 300%',
              padding: '3px',
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="w-full h-full bg-white dark:bg-gray-900 rounded-full" />
          </motion.div>
        )}

        {/* Avatar Container with 3D Effect */}
        <motion.div
          className={`relative w-20 h-20 rounded-full overflow-hidden ${
            isActive ? 'ring-2 ring-white dark:ring-gray-900 ring-offset-2' : 'ring-2 ring-gray-300 dark:ring-gray-700'
          }`}
          style={{
            transformStyle: 'preserve-3d',
          }}
          whileHover={{
            rotateY: 10,
            rotateX: -5,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <img
            src={avatar}
            alt={name}
            className="w-full h-full object-cover"
          />
          
          {/* Glassmorphic Overlay for Own Story */}
          {isOwn && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-primary/80 to-secondary/80 backdrop-blur-sm flex items-center justify-center"
              whileHover={{ opacity: 0.9 }}
            >
              <motion.div
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.2, rotate: 90 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Plus className="w-5 h-5 text-primary" />
              </motion.div>
            </motion.div>
          )}

          {/* Shine Effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-0"
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
      </div>

      {/* Name with Truncate */}
      <motion.p
        className="text-xs text-gray-900 dark:text-white max-w-[80px] truncate text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: index * 0.05 + 0.1 }}
      >
        {name}
      </motion.p>
    </motion.div>
  );
}
