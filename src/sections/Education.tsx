import { motion } from 'motion/react';
import { GraduationCap, MapPin } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { GlassBackdrop } from '@/components/common/GlassBackdrop';
import { GlassCard } from '@/components/common/GlassCard';
import { educationList } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { VIEWPORT_ONCE, fadeUpVariants } from '@/lib/motion';

/**
 * Section 08 — Compact Education block.
 * Only renders status / CGPA when verified and defined in src/data/education.ts.
 */
export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative bg-[var(--color-bg)] py-[clamp(3.5rem,7vw,6rem)] border-b border-[var(--color-border)]"
    >
      <GlassBackdrop variant="education" />

      <Container size="xl" className="relative z-[1]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <div className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase text-[var(--color-text-secondary)]">
              <span className="text-[var(--color-accent)]" aria-hidden="true">
                05
              </span>
              <span>Education</span>
            </div>
            <h2
              id="education-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-[-0.03em] leading-[1.08] text-[var(--color-text)]"
            >
              Academic{' '}
              <span className="font-editorial-italic text-[1.1em] font-normal">
                foundation.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-8">
            <ul className="flex flex-col gap-4">
              {educationList.map((edu) => (
                <motion.li
                  key={edu.id}
                  variants={prefersReducedMotion ? undefined : fadeUpVariants}
                  initial={prefersReducedMotion ? false : 'hidden'}
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                >
                  <GlassCard className="flex flex-col gap-4 p-6 sm:p-8 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] text-[var(--color-accent)]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[var(--color-text)]">
                        {edu.degree}
                      </h3>
                      <p className="text-sm sm:text-base text-[var(--color-text-secondary)]">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 sm:items-end font-mono text-xs tracking-[0.06em] text-[var(--color-text-muted)] pl-15 sm:pl-0">
                    {edu.status && <span className="text-[var(--color-text)]">{edu.status}</span>}
                    {edu.cgpa && <span>CGPA: {edu.cgpa}</span>}
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                      {edu.location}
                    </span>
                  </div>
                  </GlassCard>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
