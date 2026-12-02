import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface IntroLoaderProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

export function IntroLoader({ onRevealStart, onComplete }: IntroLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      const immediate = window.setTimeout(() => {
        onRevealStart();
        onComplete();
      }, 0);
      return () => window.clearTimeout(immediate);
    }

    const revealTimer = window.setTimeout(() => {
      setVisible(false);
      onRevealStart();
    }, 1150);

    return () => window.clearTimeout(revealTimer);
  }, [prefersReducedMotion, onRevealStart, onComplete]);

  const isVisible = visible && !prefersReducedMotion;

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          key="flashlyy-intro"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#111111] px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <BrandLogo variant="light" className="w-52 sm:w-64 md:w-72 h-auto" />
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.24, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 h-px w-28 origin-center bg-[#B99A6B]/80"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
