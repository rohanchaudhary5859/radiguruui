import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Camera, Video, Image, Clock } from 'lucide-react';
import { useState } from 'react';

interface FloatingCreateButtonProps {
  onClick?: () => void;
  hidden?: boolean;
}

export function FloatingCreateButton({ onClick, hidden = false }: FloatingCreateButtonProps) {
  const [open, setOpen] = useState(false);

  if (hidden) return null;

  const menuItems = [
    { icon: Camera, label: 'Create Post', color: 'bg-blue-500' },
    { icon: Video, label: 'Reel', color: 'bg-pink-500' },
    { icon: Image, label: 'Photo', color: 'bg-green-500' },
    { icon: Clock, label: 'Story', color: 'bg-purple-500' },
  ];

  return (
    <div
      className="fixed right-6 z-50 flex flex-col items-end space-y-3"
      style={{ bottom: '100px' }} // 👈 margin 100px from bottom
    >
      <AnimatePresence>
        {open &&
          menuItems.map((item, index) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: index * 0.05 }}
              className={`flex items-center space-x-3 px-4 py-2 rounded-full text-white shadow-lg ${item.color}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </motion.button>
          ))}
      </AnimatePresence>

      {/* Main Floating Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-full shadow-2xl flex items-center justify-center relative overflow-hidden"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <Plus className="w-7 h-7 text-white" strokeWidth={3} />
        </motion.div>
      </motion.button>
    </div>
  );
}
