import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 750);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="wanderly-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-forest flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-5"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
              className="w-14 h-14 rounded-2xl bg-limeaccent text-forest flex items-center justify-center shadow-2xl shadow-limeaccent/25"
            >
              <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8">
                <circle
                  cx="16"
                  cy="16"
                  r="11.5"
                  stroke="#123C32"
                  strokeWidth="1.75"
                  strokeOpacity="0.35"
                />
                <path
                  d="M21.5 10.5L18.2 18.2L10.5 21.5L13.8 13.8L21.5 10.5Z"
                  fill="#123C32"
                />
                <circle cx="16" cy="16" r="2" fill="#C5F277" />
              </svg>
            </motion.div>
            <div className="flex flex-col items-center">
              <span className="font-display text-3xl text-white font-semibold tracking-tight">
                Wanderly<span className="text-limeaccent">.</span>
              </span>
              <div className="mt-4 w-36 h-[2px] bg-white/15 rounded-full overflow-hidden">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-limeaccent rounded-full"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
