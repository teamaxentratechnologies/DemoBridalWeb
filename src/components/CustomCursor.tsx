import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest<HTMLElement>('[data-cursor]');
      if (labelEl) {
        setCursorLabel(labelEl.dataset.cursor || null);
        setIsPointer(true);
        return;
      }

      setCursorLabel(null);
      const interactive = target.closest(
        'a, button, input, select, textarea, [role="button"]'
      );
      setIsPointer(Boolean(interactive));
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border border-[#C8A464]/65 backdrop-blur-[1px]"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: cursorLabel ? 72 : isPointer ? 46 : 30,
          height: cursorLabel ? 72 : isPointer ? 46 : 30,
          opacity: isVisible ? 1 : 0,
          backgroundColor: cursorLabel
            ? 'rgba(51, 13, 20, 0.9)'
            : isPointer
              ? 'rgba(200, 164, 100, 0.14)'
              : 'rgba(200, 164, 100, 0)',
          borderColor: cursorLabel
            ? 'rgba(224, 195, 138, 0.85)'
            : 'rgba(200, 164, 100, 0.6)',
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {cursorLabel && (
          <span className="font-sans text-[11px] font-medium tracking-[0.1em] text-[#FBF7F0]">
            {cursorLabel}
          </span>
        )}
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] h-1.5 w-1.5 rounded-full bg-[#C8A464]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible && !cursorLabel ? 1 : 0,
          scale: isPointer ? 0.4 : 1,
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
