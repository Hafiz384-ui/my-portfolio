import { motion } from 'motion/react';
import { Container } from '@/components/common/Container';
import { GlassBackdrop } from '@/components/common/GlassBackdrop';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { skillGroups } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { VIEWPORT_ONCE, fadeUpVariants } from '@/lib/motion';
import { cn } from '@/lib/utils';

const BENTO_SPANS: Record<string, string> = {
  frontend: 'lg:col-span-7',
  'state-data': 'lg:col-span-5',
  backend: 'lg:col-span-6',
  databases: 'lg:col-span-6',
  'integrations-tools': 'lg:col-span-12',
};

/**
 * Section 07 — Technical Expertise in a bento grid.
 * Grouped technologies with clean editorial framing — no percentage bars or fake ratings.
 */
export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative bg-[var(--color-bg-elevated)] py-[var(--section-py)] border-b border-[var(--color-border)]"
    >
      <GlassBackdrop variant="skills" />

      <Container size="xl" className="relative z-[1]">
        <div className="flex flex-col gap-12 sm:gap-14">
          <div id="skills-heading">
            <SectionHeading
              index="04"
              eyebrow="Technical Expertise"
              title="Tools &"
              emphasis="capabilities."
              description="Grouped by engineering domain — only technologies I actively work with and can discuss directly."
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {skillGroups.map((group, index) => {
              const spanClass = BENTO_SPANS[group.id] ?? 'lg:col-span-6';
              const indexLabel = String(index + 1).padStart(2, '0');
              const isWideRow = group.id === 'integrations-tools';

              return (
                <motion.article
                  key={group.id}
                  variants={prefersReducedMotion ? undefined : fadeUpVariants}
                  initial={prefersReducedMotion ? false : 'hidden'}
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className={cn(spanClass)}
                >
                  <GlassCard
                    className={cn(
                      'flex h-full flex-col justify-between gap-6 p-6 sm:p-8',
                      isWideRow && 'lg:flex-row lg:items-center lg:gap-10',
                    )}
                  >
                  <div className={cn('flex flex-col gap-2', isWideRow && 'lg:max-w-sm lg:shrink-0')}>
                    <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--color-accent)]">
                      {indexLabel}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[var(--color-text)]">
                      {group.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {group.description}
                    </p>
                  </div>

                  <ul
                    aria-label={group.title}
                    className={cn('flex flex-wrap gap-2.5', isWideRow && 'lg:justify-end')}
                  >
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-3.5 py-1.5 font-mono text-xs text-[var(--color-text)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  </GlassCard>
                </motion.article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
