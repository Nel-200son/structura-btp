import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ finishLoading }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 3000; // 3 seconds
    const intervalTime = 30;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            finishLoading();
          }, 400); // Small buffer before slide out
          return 100;
        }
        return Math.min(prev + step, 100);
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [finishLoading]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="w-full max-w-md px-6 text-center">
        {/* Logo Icon */}
        <motion.div
          className="mb-8 flex items-center justify-center gap-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative h-16 w-16 flex items-center justify-center">
            {/* Styled building icon */}
            <svg
              className="h-12 w-12 text-gold"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-7.5 2.727m0 15.273V5.727m0 0L5.25 9m0 12v-9"
              />
            </svg>
          </div>
          <span className="font-bebas text-4xl tracking-wider text-charcoal">
            STRUCTURA<span className="text-gold">.BTP</span>
          </span>
        </motion.div>

        {/* Counter */}
        <motion.div
          className="font-barlow-condensed text-5xl font-bold tracking-widest text-charcoal mb-4"
          key={Math.floor(progress)}
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 1 }}
        >
          {Math.floor(progress)}%
        </motion.div>

        {/* Progress Bar Container */}
        <div className="h-[3px] w-full bg-surface relative overflow-hidden">
          {/* Animated Line */}
          <motion.div
            className="absolute left-0 top-0 h-full bg-gold"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>

        <motion.p
          className="font-barlow text-xs tracking-wider text-text-muted mt-4 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Nous bâtissons vos ambitions
        </motion.p>
      </div>
    </motion.div>
  );
}
