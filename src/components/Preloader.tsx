import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { STUDIO_CONTACT } from '../data/studioData';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const timer = window.setTimeout(
      () => {
        setIsVisible(false);
        onComplete();
      },
      prefersReduced ? 150 : 1200
    );

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="bridal-preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#330D14] text-[#FBF7F0] editorial-grain"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-6 px-6 text-center">
            <motion.svg
              width="46"
              height="46"
              viewBox="0 0 46 46"
              fill="none"
              className="text-[#E0C38A]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.path
                d="M23 4L40 23L23 42L6 23L23 4Z"
                stroke="currentColor"
                strokeWidth="0.9"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.circle
                cx="23"
                cy="23"
                r="4"
                stroke="currentColor"
                strokeWidth="0.9"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.35 }}
              />
            </motion.svg>

            <div className="overflow-hidden">
              <motion.p
                className="font-serif text-3xl tracking-[0.14em] text-[#FBF7F0] sm:text-4xl"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              >
                {STUDIO_CONTACT.brandName}
              </motion.p>
            </div>

            <div className="relative h-px w-52 overflow-hidden bg-[#FBF7F0]/18">
              <motion.div
                className="absolute inset-y-0 left-0 bg-[#E0C38A]"
                initial={{ scaleX: 0, transformOrigin: 'left' }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <motion.p
              className="text-xs tracking-[0.22em] text-[#E0C38A]/90"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
            >
              Indian Bridal Artistry · Mumbai · Pune · Udaipur
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
