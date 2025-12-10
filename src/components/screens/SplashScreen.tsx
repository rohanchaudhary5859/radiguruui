import { useEffect } from 'react';
import { motion } from 'motion/react';
import logo from 'figma:asset/6aad2abc5e6ddca6770248ddcce043d07149062b.png';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000); // 2 seconds
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: [0.8, 1.05, 1] }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <img src={logo} alt="Medigram" className="w-64 mx-auto" />
      </motion.div>
    </div>
  );
}
