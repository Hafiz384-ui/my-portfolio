import { useRef } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { Magnetic } from '@/components/motion/Magnetic';
import { personalInfo } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useCanHover, useIsMobile } from '@/hooks/useMediaCapabilities';
import {
  EDITORIAL_EASE,
  MOTION_DURATION,
  maskedLineContainerVariants,
  maskedLineVariants,
} from '@/lib/motion';

const HEADLINE_LINES = [
  { text: 'Building digital', italic: false },
  { text: 'products with', italic: false },
  { text: 'purpose.', italic: true },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const prefersReducedMotion = useReducedMotion();
  const canHover = useCanHover();
  const isMobile = useIsMobile();

  const enableRichMotion = !prefersReducedMotion && !isMobile;
  const enablePointerGlow = enableRichMotion && canHover;

  // Moment 4 — Pointer-following soft accent glow on CSS grid background.
  const pointerX = useMotionValue(68);
  const pointerY = useMotionValue(36);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.5 });
  const glowBackground = useMotionTemplate`radial-gradient(38rem circle at ${smoothX}% ${smoothY}%, var(--color-accent-soft), transparent 65%)`;

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!enablePointerGlow || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const xPct = ((event.clientX - rect.left) / rect.width) * 100;
    const yPct = ((event.clientY - rect.top) / rect.height) * 100;
    pointerX.set(xPct);
    pointerY.set(yPct);
  };

  // Moment 3 — Gentle scroll parallax on the atmospheric background portrait (desktop + motion enabled).
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], enableRichMotion ? ['0%', '8%'] : ['0%', '0%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleHeroMouseMove}
      className="relative overflow-hidden bg-[var(--color-bg)] min-h-[100svh] flex items-center pt-[calc(var(--nav-height)+clamp(1.75rem,3.5vw,3rem))] pb-[clamp(2.5rem,5vw,4rem)]"
    >
      {/* Existing editorial CSS grid lines preserved across hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-editorial-grid" />

      {/* Editorial Portrait Background — seamlessly masked into the hero canvas (no card, no border) */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: MOTION_DURATION.hero, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-full sm:w-[78%] lg:w-[56%] xl:w-[50%] overflow-hidden"
      >
        <motion.div
          style={{ y: portraitY }}
          className="relative h-full w-full will-change-transform hero-portrait-mask"
        >
          <img
            src={personalInfo.portraitPath}
            alt=""
            width={1024}
            height={1365}
            loading="eager"
            decoding="async"
            className="hero-portrait-image h-full w-full object-cover object-[54%_18%]"
          />

          {/* Subtle editorial tint — disabled in light mode via CSS variable to preserve natural skin tones */}
          <div
            className="absolute inset-0"
            style={{
              opacity: 'var(--portrait-tint-opacity)',
              mixBlendMode: 'var(--portrait-tint-blend)' as CSSProperties['mixBlendMode'],
              background:
                'linear-gradient(155deg, var(--color-accent-soft) 0%, transparent 55%, var(--color-bg) 100%)',
            }}
          />
        </motion.div>

        {/* Smooth directional blends into the hero background (theme-aware via CSS variables) */}
        <div
          className="absolute inset-0"
          style={{
            background: 'var(--portrait-left-fade)',
          }}
        />
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background: 'var(--portrait-right-fade)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'var(--portrait-vertical-fade)',
          }}
        />
        {/* Extra mobile readability scrim so text over the portrait stays high-contrast */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background: 'var(--portrait-mobile-scrim)',
          }}
        />
      </motion.div>

      {/* Subtle fine grain texture spanning hero and portrait */}
      <div
        aria-hidden="true"
        style={{ opacity: 'var(--portrait-grain-opacity)' }}
        className="pointer-events-none absolute inset-0 z-[2] bg-grain"
      />

      {/* Moment 4 — Soft pointer-following accent glow */}
      {enablePointerGlow ? (
        <motion.div
          aria-hidden="true"
          style={{ background: glowBackground }}
          className="pointer-events-none absolute inset-0 z-[3]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3]"
          style={{
            background:
              'radial-gradient(32rem circle at 72% 32%, var(--color-accent-soft), transparent 65%)',
          }}
        />
      )}

      {/* Foreground editorial content — left-aligned with clean breathing room */}
      <Container size="xl" className="relative z-10">
        <div className="flex flex-col gap-7 max-w-[44rem]">
          {/* Eyebrow & optional availability */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.reveal, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase text-[var(--color-text-secondary)]"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
            <span>{personalInfo.eyebrow}</span>
            {personalInfo.availabilityLabel && (
              <>
                <span className="text-[var(--color-border-strong)]" aria-hidden="true">
                  /
                </span>
                <span className="text-[var(--color-text)]">{personalInfo.availabilityLabel}</span>
              </>
            )}
          </motion.div>

          {/* Moment 2 — Oversized masked headline lines (80ms stagger), simple fade on mobile/reduced motion */}
          <motion.h1
            variants={enableRichMotion ? maskedLineContainerVariants : undefined}
            initial={prefersReducedMotion ? false : enableRichMotion ? 'hidden' : { opacity: 0 }}
            animate={enableRichMotion ? 'visible' : { opacity: 1 }}
            transition={
              enableRichMotion
                ? undefined
                : { duration: MOTION_DURATION.reveal, ease: EDITORIAL_EASE }
            }
            className="font-display text-[length:var(--text-hero)] font-medium tracking-[-0.038em] leading-[0.98] text-[var(--color-text)]"
          >
            {HEADLINE_LINES.map((line) => (
              <span key={line.text} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  variants={enableRichMotion ? maskedLineVariants : undefined}
                  className={
                    line.italic
                      ? 'block font-editorial-italic text-[1.12em] font-normal text-[var(--color-text)]'
                      : 'block'
                  }
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          {/* Name + Positioning copy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: enableRichMotion ? 0.22 : 0.08,
              ease: EDITORIAL_EASE,
            }}
            className="flex flex-col gap-2 max-w-xl"
          >
            <p className="font-display text-lg font-medium tracking-[-0.015em] text-[var(--color-text)]">
              {personalInfo.name}
            </p>
            <p className="text-[length:var(--text-body-lg)] leading-relaxed text-[var(--color-text-secondary)]">
              {personalInfo.positioning}
            </p>
          </motion.div>

          {/* CTAs — Moment 11 magnetic shift on primary button */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: enableRichMotion ? 0.3 : 0.14,
              ease: EDITORIAL_EASE,
            }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <Magnetic maxOffset={8}>
              <Button variant="primary" size="lg" href="#work">
                Explore My Work
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Magnetic>

            <Button
              variant="secondary"
              size="lg"
              href={personalInfo.resumePath}
              download
            >
              Download Resume
              <Download className="w-4 h-4" aria-hidden="true" />
            </Button>
          </motion.div>

          {/* Location metadata */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: enableRichMotion ? 0.38 : 0.18,
              ease: EDITORIAL_EASE,
            }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 border-t border-[var(--color-border)] max-w-xl font-mono text-xs tracking-[0.06em] text-[var(--color-text-muted)]"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
              {personalInfo.location}
            </span>
            <span aria-hidden="true">·</span>
            <span>{personalInfo.timezone}</span>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
