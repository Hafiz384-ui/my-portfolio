import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import type { ProjectItem } from '@/data';
import { Button } from '@/components/common/Button';
import { GlassCard } from '@/components/common/GlassCard';
import { ProjectMedia } from '@/components/projects/ProjectMedia';
import { cn } from '@/lib/utils';

export interface StackedProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  enableStickyStack: boolean;
  onMediaHoverChange?: (hovering: boolean) => void;
}

/**
 * Moment 7 — Featured project card.
 * Sticks on desktop and gently scales down to 0.95 as subsequent cards pass over it.
 * Renders as a standard vertical editorial card on mobile or reduced motion.
 */
export function StackedProjectCard({
  project,
  index,
  total,
  enableStickyStack,
  onMediaHoverChange,
}: StackedProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const isLast = index === total - 1;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    enableStickyStack && !isLast ? [1, 0.95] : [1, 1],
  );

  const indexLabel = String(index + 1).padStart(2, '0');
  const stickyTopOffset = `calc(var(--nav-height) + ${1.5 + index * 1.15}rem)`;

  return (
    <motion.article
      ref={cardRef}
      style={{
        scale,
        top: enableStickyStack ? stickyTopOffset : undefined,
      }}
      className={cn(
        'origin-top',
        enableStickyStack && 'lg:sticky will-change-transform',
      )}
    >
      <GlassCard variant="stacked" className="p-5 sm:p-7 lg:p-9">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Media column */}
        <div className="lg:col-span-7">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.name} live demo`}
              className="block rounded-[var(--radius-md)] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-4"
            >
              <ProjectMedia project={project} onHoverChange={onMediaHoverChange} />
            </a>
          ) : (
            <ProjectMedia project={project} onHoverChange={onMediaHoverChange} />
          )}
        </div>

        {/* Details column */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* Index & status */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs tracking-[0.12em] uppercase text-[var(--color-text-muted)]">
              <span className="text-[var(--color-accent)]">{indexLabel}</span>
              {' / '}
              {project.category}
            </span>

            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em]',
                project.status === 'Live Demo'
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)] text-[var(--color-accent)]'
                  : 'border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)]',
              )}
            >
              {project.status}
            </span>
          </div>

          {/* Title & role */}
          <div className="flex flex-col gap-1.5">
            <h3 className="font-display text-[length:var(--text-h3)] font-medium tracking-[-0.025em] text-[var(--color-text)]">
              {project.name}
            </h3>
            <p className="font-mono text-xs tracking-[0.06em] uppercase text-[var(--color-text-muted)]">
              Role: {project.role}
            </p>
          </div>

          {/* Description */}
          <p className="text-[length:var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
            {project.description}
          </p>

          {/* Stack — clean concise list */}
          {project.stack.length > 0 && (
            <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-[11px] text-[var(--color-text-secondary)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}

          {/* Honest note (e.g. demo mode / test Stripe / in progress) */}
          {project.note && (
            <p className="border-l-2 border-[var(--color-border-strong)] pl-3 text-xs leading-relaxed text-[var(--color-text-muted)]">
              {project.note}
            </p>
          )}

          {/* Verified links only */}
          {(project.liveUrl || project.repoUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl && (
                <Button
                  variant="primary"
                  size="sm"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              )}

              {project.repoUrl && (
                <Button
                  variant="secondary"
                  size="sm"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Source Code
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
      </GlassCard>
    </motion.article>
  );
}
