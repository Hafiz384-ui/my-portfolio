import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EDITORIAL_EASE, MOTION_DURATION } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useMediaCapabilities';

const SESSION_KEY = 'artaza_intro_curtain_seen';

export interface IntroCurtainProps {
  wordmark: string;
}

/**
 * Moment 1 — Intro curtain.
 * Shows the wordmark, then wipes up. Max 900ms, once per session, skippable by click/Escape.
 * Removed on mobile (<768px) or when prefers-reduced-motion is enabled.
 */
export function IntroCurtain({ wordmark }: IntroCurtainProps) {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [visible, setVisible] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || isMobile) {
      setVisible(false);
      return;
    }

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // sessionStorage may be unavailable; continue without blocking.
    }

    setVisible(true);

    // Start wipe-up promptly so total curtain lifecycle stays within 900ms.
    timerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, 320);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [prefersReducedMotion, isMobile]);

  const dismiss = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible]);

  if (prefersReducedMotion || isMobile) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Intro"
          onClick={dismiss}
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: {
              duration: MOTION_DURATION.curtain - 0.32,
              ease: EDITORIAL_EASE,
            },
          }}
          className="fixed inset-0 z-[var(--z-overlay)] flex cursor-pointer items-center justify-center bg-[var(--color-bg)] border-b border-[var(--color-border)]"
        >
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.28, ease: EDITORIAL_EASE },
            }}
            exit={{
              opacity: 0,
              y: -12,
              transition: { duration: 0.22, ease: EDITORIAL_EASE },
            }}
            className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.04em] text-[var(--color-text)]"
          >
            {wordmark}
          </motion.span>
          <span className="sr-only">Click to skip intro</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
