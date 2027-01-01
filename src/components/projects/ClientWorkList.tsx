import { useState } from 'react';
import type { MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { Lock } from 'lucide-react';
import type { ProjectItem } from '@/data';
import { ProjectMedia } from '@/components/projects/ProjectMedia';
import { EDITORIAL_EASE, MOTION_DURATION } from '@/lib/motion';

export interface ClientWorkListProps {
  projects: ProjectItem[];
  enableHoverPreview: boolean;
}

/**
 * Moment 8 — Client / professional work list.
 * Desktop with fine pointer: floating preview image/cover tracks the pointer on hover.
 * Mobile / touch / reduced motion: compact preview renders directly inside each row.
 */
export function ClientWorkList({ projects, enableHoverPreview }: ClientWorkListProps) {
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 320, damping: 28, mass: 0.45 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enableHoverPreview) return;
    rawX.set(event.clientX);
    rawY.set(event.clientY);
  };

  return (
    <div onMouseMove={handleMouseMove} className="relative">
      <ul className="border-t border-[var(--color-border)] divide-y divide-[var(--color-border)]">
        {projects.map((project, index) => {
          const isPrivate = project.status === 'Private Client Project';
          const indexLabel = String(index + 1).padStart(2, '0');

          return (
            <li
              key={project.id}
              onMouseEnter={() => enableHoverPreview && setHoveredProject(project)}
              onMouseLeave={() => enableHoverPreview && setHoveredProject(null)}
              className="group py-7 sm:py-8 transition-colors duration-[var(--duration-micro)] hover:bg-[color-mix(in_srgb,var(--color-surface)_45%,transparent)] -mx-3 px-3 rounded-[var(--radius-sm)]"
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-6">
                {/* Index & name */}
                <div className="md:col-span-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[var(--color-text-muted)]">
                    {indexLabel}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium tracking-[-0.025em] text-[var(--color-text)] transition-transform duration-[var(--duration-micro)] ease-[var(--ease-editorial)] group-hover:translate-x-1">
                      {project.name}
                    </h3>
                    <span className="text-sm text-[var(--color-text-secondary)]">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Role & summary */}
                <div className="md:col-span-5 flex flex-col gap-1.5">
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {project.description}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                    Role: {project.role}
                  </p>
                </div>

                {/* Status label */}
                <div className="md:col-span-3 flex md:justify-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-text-secondary)] whitespace-nowrap">
                    {isPrivate && <Lock className="h-3 w-3 text-[var(--color-text-muted)]" aria-hidden="true" />}
                    {project.status}
                  </span>
                </div>

                {/* Inline preview for mobile, touch devices, and reduced motion */}
                {!enableHoverPreview && (
                  <div className="md:col-span-12 pt-1 max-w-sm">
                    <ProjectMedia project={project} compact />
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {/* Floating pointer-following preview on fine-pointer desktop */}
      {enableHoverPreview && (
        <AnimatePresence>
          {hoveredProject && (
            <motion.div
              aria-hidden="true"
              style={{ x, y }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: { duration: MOTION_DURATION.micro, ease: EDITORIAL_EASE },
              }}
              exit={{
                opacity: 0,
                scale: 0.92,
                transition: { duration: 0.16, ease: EDITORIAL_EASE },
              }}
              className="pointer-events-none fixed left-0 top-0 z-[var(--z-cursor)] ml-6 -mt-28 hidden w-72 overflow-hidden rounded-[var(--radius-md)] shadow-[var(--shadow-elevated)] lg:block"
            >
              <ProjectMedia project={hoveredProject} compact />
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
