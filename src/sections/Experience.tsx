import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MapPin } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { GlassBackdrop } from '@/components/common/GlassBackdrop';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { experienceList } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useMediaCapabilities';
import { VIEWPORT_ONCE, fadeUpVariants } from '@/lib/motion';

/**
 * Section 06 — Experience (Moment 10).
 * Editorial timeline where the accent line draws with scroll progress on desktop.
 * Renders a static line on mobile or under reduced motion.
 * Never renders unverified dates (kept undefined in src/data/experience.ts).
 */
export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const animateLine = !prefersReducedMotion && !isMobile;

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.78', 'end 0.55'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], animateLine ? [0, 1] : [1, 1]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative bg-[var(--color-bg)] py-[var(--section-py)] border-b border-[var(--color-border)]"
    >
      <GlassBackdrop variant="experience" />

      <Container size="xl" className="relative z-[1]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column — heading */}
          <div className="lg:col-span-4">
            <div id="experience-heading" className="lg:sticky lg:top-[calc(var(--nav-height)+3rem)]">
              <SectionHeading
                index="03"
                eyebrow="Experience"
                title="Where I have"
                emphasis="worked."
                description="Real software-house contributions across client-facing frontend interfaces, API integration, and collaborative delivery."
              />
            </div>
          </div>

          {/* Right column — timeline with scroll-drawn line (Moment 10) */}
          <div ref={timelineRef} className="relative lg:col-span-8 pl-8 sm:pl-12">
            {/* Base track */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 sm:left-3.5 top-2 w-px bg-[var(--color-border)]"
            />
            {/* Animated accent line drawing with scroll */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY }}
              className="absolute bottom-2 left-2.5 sm:left-3.5 top-2 w-px origin-top bg-[var(--color-accent)] will-change-transform"
            />

            <ol className="flex flex-col gap-12">
              {experienceList.map((item) => (
                <motion.li
                  key={item.id}
                  variants={prefersReducedMotion ? undefined : fadeUpVariants}
                  initial={prefersReducedMotion ? false : 'hidden'}
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="relative"
                >
                  {/* Timeline node kept outside GlassCard so clip does not crop it */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.05rem] sm:-left-[2.55rem] top-8 z-[3] h-3 w-3 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-bg)]"
                  />

                  <GlassCard className="flex flex-col gap-6 p-6 sm:p-8">

                  {/* Role header */}
                  <div className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-[length:var(--text-h3)] font-medium tracking-[-0.025em] text-[var(--color-text)]">
                        {item.company}
                      </h3>
                      <p className="text-base font-medium text-[var(--color-text-secondary)]">
                        {item.role}
                      </p>
                    </div>

                    <div className="flex flex-col gap-1 sm:items-end font-mono text-xs tracking-[0.06em] text-[var(--color-text-muted)]">
                      {item.period && (
                        <span className="text-[var(--color-text)]">{item.period}</span>
                      )}
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-[length:var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
                    {item.summary}
                  </p>

                  {/* Responsibilities */}
                  <ul className="flex flex-col gap-2.5">
                    {item.responsibilities.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm sm:text-[0.95rem] leading-relaxed text-[var(--color-text)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  {item.technologies.length > 0 && (
                    <ul
                      aria-label={`Technologies used at ${item.company}`}
                      className="flex flex-wrap gap-2 pt-2 border-t border-[var(--color-border)]"
                    >
                      {item.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-[11px] text-[var(--color-text-secondary)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                  </GlassCard>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
