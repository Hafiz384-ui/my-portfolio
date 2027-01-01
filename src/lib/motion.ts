import type { Transition, Variants } from 'motion/react';

/**
 * Shared motion tokens matching section 5 of ARTAZA_PORTFOLIO_MASTER_PLAN.md.
 * Easing: cubic-bezier(0.16, 1, 0.3, 1)
 * Micro: 200ms, Reveal: 600ms, Hero sequence: under 1.2s, Curtain: max 900ms.
 */
export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export const MOTION_DURATION = {
  micro: 0.2,
  reveal: 0.6,
  hero: 0.85,
  curtain: 0.9,
} as const;

export const MOTION_STAGGER = {
  heroLine: 0.08,
  item: 0.06,
} as const;

export const editorialTransition = (
  duration: number = MOTION_DURATION.reveal,
  delay: number = 0,
): Transition => ({
  duration,
  delay,
  ease: EDITORIAL_EASE,
});

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: editorialTransition(MOTION_DURATION.reveal),
  },
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: editorialTransition(MOTION_DURATION.reveal),
  },
};

/**
 * Moment 2 — Hero headline line rises from a mask with 80ms stagger.
 */
export const maskedLineContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: MOTION_STAGGER.heroLine,
    },
  },
};

export const maskedLineVariants: Variants = {
  hidden: {
    y: '105%',
    opacity: 0,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: editorialTransition(MOTION_DURATION.hero),
  },
};

/**
 * Moment 3 — Portrait clip-path reveal with scale 1.15 -> 1.
 */
export const portraitRevealVariants: Variants = {
  hidden: {
    clipPath: 'inset(100% 0% 0% 0%)',
    scale: 1.15,
  },
  visible: {
    clipPath: 'inset(0% 0% 0% 0%)',
    scale: 1,
    transition: editorialTransition(MOTION_DURATION.hero, 0.12),
  },
};

/**
 * Moment 12 — Contact finale headline scales in gently.
 */
export const finaleHeadlineVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    y: 16,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: editorialTransition(MOTION_DURATION.reveal),
  },
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;
