import { useEffect } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { EDITORIAL_EASE, MOTION_DURATION } from '@/lib/motion';

export interface ViewCursorProps {
  active: boolean;
  label?: string;
}

/**
 * Moment 9 — Project "View" cursor indicator.
 * Tracks pointer globally while hovering a project image/cover on fine-pointer desktop.
 * Native cursor stays visible at all times.
 */
export function ViewCursor({ active, label = 'View' }: ViewCursorProps) {
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springConfig = { stiffness: 420, damping: 32, mass: 0.35 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [rawX, rawY]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          style={{ x, y }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: 1,
            scale: 1,
            transition: { duration: MOTION_DURATION.micro, ease: EDITORIAL_EASE },
          }}
          exit={{
            opacity: 0,
            scale: 0.6,
            transition: { duration: 0.16, ease: EDITORIAL_EASE },
          }}
          className="pointer-events-none fixed left-0 top-0 z-[var(--z-cursor)] -ml-9 -mt-9 flex h-18 w-18 items-center justify-center rounded-full bg-[var(--color-accent)] font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--color-accent-text)] shadow-[var(--shadow-subtle)]"
        >
          {label}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
