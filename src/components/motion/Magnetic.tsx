import { useRef } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useCanHover, useIsMobile } from '@/hooks/useMediaCapabilities';
import { cn } from '@/lib/utils';

export interface MagneticProps {
  children: ReactNode;
  maxOffset?: number;
  className?: string;
}

/**
 * Moment 11 — Magnetic CTA wrapper.
 * Shifts its child up to maxOffset (default 8px) toward the pointer on fine-pointer desktop.
 * Automatically disabled on touch devices, mobile viewports, and reduced motion.
 */
export function Magnetic({ children, maxOffset = 8, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const canHover = useCanHover();
  const isMobile = useIsMobile();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 20, mass: 0.4 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const enabled = !prefersReducedMotion && canHover && !isMobile;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    const clampedX = Math.max(-1, Math.min(1, relX));
    const clampedY = Math.max(-1, Math.min(1, relY));

    rawX.set(clampedX * maxOffset);
    rawY.set(clampedY * maxOffset);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (!enabled) {
    return <div className={cn('inline-block', className)}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={cn('inline-block will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}
