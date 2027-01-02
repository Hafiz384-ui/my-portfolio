import { useState } from 'react';
import { Container } from '@/components/common/Container';
import { GlassBackdrop } from '@/components/common/GlassBackdrop';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ViewCursor } from '@/components/motion/ViewCursor';
import { StackedProjectCard } from '@/components/projects/StackedProjectCard';
import { ClientWorkList } from '@/components/projects/ClientWorkList';
import { independentProjects, professionalProjects } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useCanHover, useIsMobile } from '@/hooks/useMediaCapabilities';

/**
 * Section 05 — Selected Work.
 * Independent projects appear first as stacked sticky cards (Moment 7).
 * Professional / client work follows as a compact hover-preview list (Moment 8).
 * Desktop fine-pointer hovers show the "View" cursor (Moment 9) while keeping native cursor visible.
 */
export function Projects() {
  const [viewCursorActive, setViewCursorActive] = useState(false);

  const prefersReducedMotion = useReducedMotion();
  const canHover = useCanHover();
  const isMobile = useIsMobile();

  const enableStickyStack = !prefersReducedMotion && !isMobile;
  const enableHoverPreview = !prefersReducedMotion && !isMobile && canHover;
  const enableViewCursor = !prefersReducedMotion && !isMobile && canHover;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative bg-[var(--color-bg)] py-[var(--section-py)] border-b border-[var(--color-border)]"
    >
      <GlassBackdrop variant="projects" />

      {/* Moment 9 — "View" cursor circle (desktop fine pointer only) */}
      {enableViewCursor && <ViewCursor active={viewCursorActive} />}

      <Container size="xl" className="relative z-[1]">
        {/* Independent Projects — First & Featured */}
        <div className="flex flex-col gap-12 sm:gap-14">
          <div id="work-heading">
            <SectionHeading
              index="02"
              eyebrow="Selected Work"
              title="Independent"
              emphasis="projects."
              description="Full-stack builds you can inspect directly. Each listing reflects actual implemented features and verified live links only."
            />
          </div>

          <div className="flex flex-col gap-8 lg:gap-12">
            {independentProjects.map((project, index) => (
              <StackedProjectCard
                key={project.id}
                project={project}
                index={index}
                total={independentProjects.length}
                enableStickyStack={enableStickyStack}
                onMediaHoverChange={enableViewCursor ? setViewCursorActive : undefined}
              />
            ))}
          </div>
        </div>

        {/* Professional / Client Work — Compact List */}
        <div className="mt-24 sm:mt-28 flex flex-col gap-10 border-t border-[var(--color-border)] pt-16 sm:pt-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-xs tracking-[0.14em] uppercase text-[var(--color-text-muted)]">
                Professional / Client Work
              </span>
              <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-[-0.03em] leading-[1.1] text-[var(--color-text)]">
                Collaborative{' '}
                <span className="font-editorial-italic text-[1.1em] font-normal">
                  delivery.
                </span>
              </h3>
              <p className="text-[length:var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
                Software-house projects contributed to as part of a team. Private repositories and
                client interfaces are labelled honestly without broken links or confidential data.
              </p>
            </div>
          </div>

          <ClientWorkList
            projects={professionalProjects}
            enableHoverPreview={enableHoverPreview}
          />
        </div>
      </Container>
    </section>
  );
}
