import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { Magnetic } from '@/components/motion/Magnetic';
import { personalInfo } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useMediaCapabilities';
import { VIEWPORT_ONCE, fadeInVariants, finaleHeadlineVariants } from '@/lib/motion';
import { toMailto } from '@/lib/utils';

type CopyState = 'idle' | 'copied' | 'error';

/**
 * Section 10 — Contact (Moment 12).
 * Oversized finale headline scales in gently on desktop; simple fade on mobile/reduced motion.
 * Uses personalInfo.email when verified — never invents a placeholder email address.
 * Copy-email button confirms only after clipboard write succeeds.
 */
export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const resetTimerRef = useRef<number | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const useScaleFinale = !prefersReducedMotion && !isMobile;

  const email = personalInfo.email;

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!email) return;

    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(email);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopyState('idle');
    }, 2600);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip bg-[var(--color-bg-elevated)] py-[var(--section-py)] border-b border-[var(--color-border)]"
    >
      {/* Subtle editorial grid wash */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-40" />

      <Container size="xl" className="relative z-[var(--z-base)]">
        <div className="flex flex-col items-start gap-10 sm:gap-12 max-w-4xl">
          <div className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase text-[var(--color-text-secondary)]">
            <span className="text-[var(--color-accent)]" aria-hidden="true">
              06
            </span>
            <span>Contact</span>
          </div>

          {/* Moment 12 — Oversized finale headline */}
          <motion.h2
            id="contact-heading"
            variants={prefersReducedMotion ? undefined : useScaleFinale ? finaleHeadlineVariants : fadeInVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="font-display text-[length:var(--text-finale)] font-medium tracking-[-0.035em] leading-[1.03] text-[var(--color-text)] origin-left will-change-transform"
          >
            Have a project or opportunity in mind?{' '}
            <span className="font-editorial-italic text-[1.1em] font-normal">
              Let&apos;s connect.
            </span>
          </motion.h2>

          {/* Email actions when verified email is set in src/data/personal.ts */}
          {email ? (
            <div className="flex flex-wrap items-center gap-4">
              <Magnetic maxOffset={8}>
                <Button variant="primary" size="lg" href={toMailto(email)}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Me
                </Button>
              </Magnetic>

              <Button
                variant="secondary"
                size="lg"
                onClick={handleCopyEmail}
                aria-live="polite"
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                    Copied
                  </>
                ) : copyState === 'error' ? (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy failed
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </Button>

              <span className="font-mono text-xs sm:text-sm text-[var(--color-text-secondary)]">
                {email}
              </span>
            </div>
          ) : (
            <p className="max-w-2xl text-[length:var(--text-body-lg)] leading-relaxed text-[var(--color-text-secondary)]">
              Reach out directly via LinkedIn or GitHub below.
            </p>
          )}

          {/* Direct social profiles */}
          <div className="flex flex-wrap items-center gap-6 border-t border-[var(--color-border)] pt-8 w-full">
            <a
              href={personalInfo.linkedin.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-display text-lg font-medium tracking-[-0.015em] text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
            >
              <span>{personalInfo.linkedin.label}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-[var(--duration-micro)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={personalInfo.github.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-display text-lg font-medium tracking-[-0.015em] text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
            >
              <span>{personalInfo.github.label}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-[var(--duration-micro)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
