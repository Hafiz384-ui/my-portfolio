import { useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { cn } from '@/lib/utils';

export interface VelocityMarqueeProps {
  items: readonly string[];
  baseVelocity?: number;
  className?: string;
}

/**
 * Wraps a number cleanly within [min, max).
 */
function wrap(min: number, max: number, value: number): number {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

/**
 * Moment 5 — Velocity marquee.
 * Drifts horizontally; speed and direction react to scroll velocity.
 * Pauses on pointer hover and automatically pauses when scrolled off-screen.
 */
export function VelocityMarquee({ items, baseVelocity = -3.2, className }: VelocityMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.05 });
  const [isPaused, setIsPaused] = useState(false);

  const baseX = useMotionValue(0);
  const directionRef = useRef<number>(1);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 360,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3.2], {
    clamp: false,
  });

  // Two identical tracks: wrapping [-50%, 0%) gives a seamless infinite loop.
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_time, delta) => {
    if (!isInView || isPaused) return;

    const clampedDelta = Math.min(delta, 50);
    let moveBy = directionRef.current * baseVelocity * (clampedDelta / 1000);

    const currentFactor = velocityFactor.get();
    if (currentFactor < 0) {
      directionRef.current = -1;
    } else if (currentFactor > 0) {
      directionRef.current = 1;
    }

    moveBy += directionRef.current * moveBy * Math.abs(currentFactor);
    baseX.set(baseX.get() + moveBy);
  });

  const renderTrack = (ariaHidden: boolean) => (
    <ul
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10"
    >
      {items.map((item, idx) => (
        <li
          key={`${ariaHidden ? 'clone' : 'main'}-${item}-${idx}`}
          className="inline-flex items-center gap-10 whitespace-nowrap"
        >
          <span className="font-display text-2xl lg:text-3xl font-medium tracking-[-0.03em] text-[var(--color-text-secondary)] transition-colors duration-[var(--duration-micro)] hover:text-[var(--color-text)]">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)] opacity-70"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={cn('relative w-full overflow-hidden select-none', className)}
    >
      <motion.div
        style={{ x }}
        className="flex w-max will-change-transform"
      >
        {renderTrack(false)}
        {renderTrack(true)}
      </motion.div>
    </div>
  );
}
