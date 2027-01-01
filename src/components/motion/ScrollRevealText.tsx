import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import type { MotionValue } from 'motion/react';
import { cn } from '@/lib/utils';

interface ScrollWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function ScrollWord({ word, progress, range }: ScrollWordProps) {
  const opacity = useTransform(progress, range, [0.24, 1]);

  return (
    <span className="relative mr-[0.26em] inline-block">
      <motion.span style={{ opacity }} className="will-change-[opacity]">
        {word}
      </motion.span>
    </span>
  );
}

export interface ScrollRevealTextProps {
  text: string;
  animate?: boolean;
  className?: string;
}

/**
 * Moment 6 — About text word-by-word brighten on scroll.
 * Renders fully visible when animate is false (mobile / reduced motion).
 */
export function ScrollRevealText({ text, animate = true, className }: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  if (!animate) {
    return <p className={className}>{text}</p>;
  }

  const words = text.split(' ');
  const total = words.length;

  return (
    <p ref={containerRef} className={cn('flex flex-wrap', className)}>
      {words.map((word, index) => {
        const start = index / total;
        const end = Math.min(1, start + 1 / total + 0.08);
        return (
          <ScrollWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
