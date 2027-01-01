import { Container } from '@/components/common/Container';
import { VelocityMarquee } from '@/components/motion/VelocityMarquee';
import { marqueeTechnologies } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useMediaCapabilities';

/**
 * Section 03 — Technology Marquee (Moment 5).
 * Velocity-driven infinite marquee on desktop; static wrapped list on mobile or reduced motion.
 */
export function TechMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const useStaticFallback = prefersReducedMotion || isMobile;

  return (
    <section
      aria-label="Selected technologies"
      className="relative border-y border-[var(--color-border)] bg-[var(--color-bg-elevated)] py-8 sm:py-10 overflow-x-clip"
    >
      {useStaticFallback ? (
        <Container size="xl">
          <div className="flex flex-col gap-5">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--color-text-muted)]">
              Technologies I work with
            </span>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-3">
              {marqueeTechnologies.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-2 font-display text-lg font-medium tracking-[-0.02em] text-[var(--color-text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-[var(--color-accent)] opacity-80"
                  />
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      ) : (
        <div className="relative">
          {/* Soft edge masks so technology names enter and exit cleanly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--color-bg-elevated)] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--color-bg-elevated)] to-transparent"
          />

          <VelocityMarquee items={marqueeTechnologies} baseVelocity={-2.8} />
        </div>
      )}
    </section>
  );
}
