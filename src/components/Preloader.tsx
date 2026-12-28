import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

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
      prefersReduced ? 150 : 1250
    );

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="atelier-preloader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1A1816] text-[#FAF7F2] editorial-grain"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-6 px-6 text-center">
            <motion.svg
              width="44"
              height="44"
              viewBox="0 0 44 44"
              fill="none"
              className="text-[#D4B483]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.path
                d="M22 4L38 38H6L22 4Z"
                stroke="currentColor"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
              />
              <motion.path
                d="M14 27H30"
                stroke="currentColor"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.35, ease: [0.65, 0, 0.35, 1] }}
              />
            </motion.svg>

            <div className="overflow-hidden">
              <motion.p
                className="font-serif text-3xl tracking-[0.18em] text-[#FAF7F2] sm:text-4xl"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                Aurelia Atelier
              </motion.p>
            </div>

            <div className="relative h-px w-48 overflow-hidden bg-[#FAF7F2]/15">
              <motion.div
                className="absolute inset-y-0 left-0 bg-[#D4B483]"
                initial={{ scaleX: 0, transformOrigin: 'left' }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <motion.p
              className="text-xs tracking-[0.26em] text-[#D4B483]/90"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Mumbai · Dubai · Worldwide
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
