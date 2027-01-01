import { motion } from 'motion/react';
import { Container } from '@/components/common/Container';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { personalInfo } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useMediaCapabilities';
import { VIEWPORT_ONCE, fadeUpVariants } from '@/lib/motion';

/**
 * Section 04 — About (Moment 6).
 * Asymmetric editorial grid with thin dividers, generous space,
 * and first-person copy sourced exclusively from section 2 facts.
 */
export function About() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const animateScrollWords = !prefersReducedMotion && !isMobile;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[var(--color-bg)] py-[var(--section-py)] border-b border-[var(--color-border)]"
    >
      <Container size="xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left asymmetric rail — heading & identity label */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8 lg:pr-6">
            <div className="lg:sticky lg:top-[calc(var(--nav-height)+3rem)] flex flex-col gap-6">
              <div id="about-heading">
                <SectionHeading
                  index="01"
                  eyebrow="About"
                  title="Practical systems,"
                  emphasis="thoughtful"
                  titleSuffix="interfaces."
                />
              </div>

              <p className="font-mono text-xs tracking-[0.08em] uppercase text-[var(--color-text-muted)]">
                {personalInfo.role}
              </p>
            </div>
          </div>

          {/* Right main column — scroll-brightened lead, concise bio & highlights */}
          <div className="lg:col-span-8 flex flex-col gap-12 lg:border-l lg:border-[var(--color-border)] lg:pl-14">
            {/* Moment 6 — Words brighten from muted to full opacity on scroll */}
            <ScrollRevealText
              text={personalInfo.about.lead}
              animate={animateScrollWords}
              className="font-display text-[clamp(1.625rem,3vw,2.625rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--color-text)]"
            />

            {/* Supporting concise paragraphs */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-[var(--color-border)] pt-10">
              {personalInfo.about.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  variants={prefersReducedMotion ? undefined : fadeUpVariants}
                  initial={prefersReducedMotion ? false : 'hidden'}
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="text-[length:var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Compact factual highlights separated by thin hairline dividers */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 border-t border-[var(--color-border)]">
              {personalInfo.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1.5 border-b border-[var(--color-border)] py-5 sm:pr-8 sm:odd:border-r sm:even:pl-8"
                >
                  <dt className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--color-text-muted)]">
                    {item.label}
                  </dt>
                  <dd className="font-display text-lg font-medium tracking-[-0.015em] text-[var(--color-text)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
