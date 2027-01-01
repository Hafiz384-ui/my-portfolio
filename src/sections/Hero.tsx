import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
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
  portraitRevealVariants,
} from '@/lib/motion';

const HEADLINE_LINES = [
  { text: 'Building digital', italic: false },
  { text: 'products with', italic: false },
  { text: 'purpose.', italic: true },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitContainerRef = useRef<HTMLDivElement>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);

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
  const glowBackground = useMotionTemplate`radial-gradient(36rem circle at ${smoothX}% ${smoothY}%, var(--color-accent-soft), transparent 65%)`;

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!enablePointerGlow || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const xPct = ((event.clientX - rect.left) / rect.width) * 100;
    const yPct = ((event.clientY - rect.top) / rect.height) * 100;
    pointerX.set(xPct);
    pointerY.set(yPct);
  };

  // Moment 3 — Subtle scroll parallax on the portrait frame (desktop + motion enabled).
  const { scrollYProgress } = useScroll({
    target: portraitContainerRef,
    offset: ['start end', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], enableRichMotion ? ['-4%', '5%'] : ['0%', '0%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleHeroMouseMove}
      className="relative overflow-x-clip bg-[var(--color-bg)] min-h-[100svh] flex items-center pt-[calc(var(--nav-height)+clamp(1.5rem,3vw,2.5rem))] pb-[clamp(2rem,4vw,3.5rem)]"
    >
      {/* Moment 4 — Editorial CSS grid, faint grain, and soft accent glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-editorial-grid" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grain opacity-40" />
      {enablePointerGlow ? (
        <motion.div
          aria-hidden="true"
          style={{ background: glowBackground }}
          className="pointer-events-none absolute inset-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(32rem circle at 72% 32%, var(--color-accent-soft), transparent 65%)',
          }}
        />
      )}

      {/* Subtle bottom fade into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--color-bg)] to-transparent"
      />

      <Container size="xl" className="relative z-[var(--z-base)]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left column — Typography & CTAs */}
          <div className="flex flex-col gap-7 lg:col-span-7 xl:col-span-8">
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

          {/* Right column — Moment 3 Portrait with fixed 4:5 aspect ratio (zero CLS) */}
          <div ref={portraitContainerRef} className="lg:col-span-5 xl:col-span-4 w-full max-w-sm lg:max-w-[23rem] mx-auto lg:ml-auto lg:mr-0">
            <motion.div
              variants={enableRichMotion ? portraitRevealVariants : undefined}
              initial={prefersReducedMotion ? false : enableRichMotion ? 'hidden' : { opacity: 0 }}
              animate={enableRichMotion ? 'visible' : { opacity: 1 }}
              transition={
                enableRichMotion
                  ? undefined
                  : { duration: MOTION_DURATION.reveal, ease: EDITORIAL_EASE }
              }
              className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] will-change-transform"
            >
              <motion.div
                style={{ y: portraitY }}
                className={
                  enableRichMotion
                    ? 'relative h-full w-full scale-[1.08] will-change-transform'
                    : 'relative h-full w-full'
                }
              >
                {!portraitFailed ? (
                  <img
                    src={personalInfo.portraitPath}
                    alt={personalInfo.portraitAlt}
                    width={800}
                    height={1000}
                    loading="eager"
                    decoding="async"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  /* Neutral typographic fallback when portrait.webp is not yet supplied */
                  <div className="flex h-full w-full flex-col justify-between p-6 sm:p-8 bg-gradient-to-b from-[var(--color-surface-elevated)] to-[var(--color-surface)]">
                    <div className="flex items-center justify-between font-mono text-xs tracking-[0.12em] uppercase text-[var(--color-text-muted)]">
                      <span>Profile</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
                    </div>

                    <div className="flex flex-col gap-3">
                      <span className="font-display text-6xl sm:text-7xl font-medium tracking-[-0.05em] text-[var(--color-text)] leading-none">
                        HA<span className="text-[var(--color-accent)]">.</span>
                      </span>
                      <p className="font-editorial-italic text-2xl sm:text-3xl text-[var(--color-text-secondary)]">
                        Full Stack MERN
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-4 font-mono text-[11px] tracking-[0.08em] uppercase text-[var(--color-text-muted)]">
                      <span>{personalInfo.name.split(' ').slice(-1)[0]}</span>
                      <span>Portrait pending</span>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
