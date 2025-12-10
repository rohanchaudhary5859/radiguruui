import { Home, Search, PlayCircle, MessageCircle, User } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../contexts/AppContext';

interface UltraModernBottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function UltraModernBottomNav({ activeTab, onTabChange }: UltraModernBottomNavProps) {
  const { currentUser } = useApp();

  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'reels', icon: PlayCircle, label: 'Reels' },
    { id: 'messages', icon: MessageCircle, label: 'Messages' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-50"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <div className="relative max-w-md mx-auto px-4 pb-2"> {/* ↓ reduced bottom padding */}
        <motion.div
          className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl rounded-[24px] shadow-xl border border-white/20 dark:border-gray-700/20 overflow-hidden"
          style={{
            boxShadow:
              '0 -6px 30px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.05) inset',
          }}
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none" />

          {/* Navigation Items */}
          <div className="relative flex items-center justify-around px-4 py-2"> {/* ↓ reduced padding */}
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const isCenter = index === 2;

              return (
                <motion.button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className="relative flex flex-col items-center gap-0.5"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 20,
                    delay: index * 0.05,
                  }}
                >
                  {isCenter ? (
                    <motion.div
                      className="relative"
                      whileHover={{ rotate: 360 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    >
                      <motion.div
                        className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg"
                        animate={{
                          boxShadow: [
                            '0 0 10px rgba(0, 122, 255, 0.5)',
                            '0 0 20px rgba(42, 199, 161, 0.5)',
                            '0 0 10px rgba(255, 107, 107, 0.5)',
                            '0 0 10px rgba(0, 122, 255, 0.5)',
                          ],
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        <Icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                      </motion.div>
                    </motion.div>
                  ) : (
                    <>
                      <motion.div
                        className={`relative p-2 rounded-xl transition-colors ${
                          isActive
                            ? 'bg-primary/10 dark:bg-primary/20'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                        animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                        transition={{ duration: 0.3 }}
                      >
                        {tab.id === 'profile' && currentUser ? (
                          <div
                            className={`w-6 h-6 rounded-full overflow-hidden ${
                              isActive ? 'ring-2 ring-primary ring-offset-1' : ''
                            }`}
                          >
                            <img
                              src={currentUser.avatar}
                              alt="Profile"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <Icon
                            className={`w-6 h-6 transition-colors ${
                              isActive
                                ? 'text-primary dark:text-primary'
                                : 'text-gray-600 dark:text-gray-400'
                            }`}
                            strokeWidth={isActive ? 2.5 : 2}
                          />
                        )}
                      </motion.div>

                      {isActive && (
                        <motion.span
                          className="text-[9px] text-primary dark:text-primary"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ type: 'spring', stiffness: 300 }}
                        >
                          {tab.label}
                        </motion.span>
                      )}
                    </>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Bottom Accent Line */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
