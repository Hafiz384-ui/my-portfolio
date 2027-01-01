import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import type { ProjectItem } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

export interface ProjectMediaProps {
  project: ProjectItem;
  className?: string;
  compact?: boolean;
  onHoverChange?: (hovering: boolean) => void;
}

/**
 * Renders a project's visual:
 * - Muted looping video ONLY when project.video exists and is in view, with poster + pause control.
 * - Real screenshot when project.image exists and loads cleanly.
 * - Neutral typographic cover fallback when image is missing or fails (never an invented screenshot).
 */
export function ProjectMedia({ project, className, compact = false, onHoverChange }: ProjectMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(containerRef, { amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();

  const [imageFailed, setImageFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);

  const hasVideo = Boolean(project.video) && !videoFailed;
  const hasImage = Boolean(project.image) && !imageFailed;
  const shouldPlayVideo = hasVideo && isInView && !isUserPaused && !prefersReducedMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;

    if (shouldPlayVideo) {
      video.play().catch(() => {
        // Autoplay may be blocked; user can press Play manually.
      });
    } else {
      video.pause();
    }
  }, [hasVideo, shouldPlayVideo]);

  const toggleVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isUserPaused || video.paused) {
      setIsUserPaused(false);
      video.play().catch(() => {});
    } else {
      setIsUserPaused(true);
      video.pause();
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
      className={cn(
        'group/media relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] aspect-[16/10]',
        className,
      )}
    >
      {hasVideo ? (
        <>
          <video
            ref={videoRef}
            src={project.video}
            poster={project.videoPoster ?? project.image}
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            aria-label={`${project.name} preview recording`}
            className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-editorial)] group-hover/media:scale-[1.03]"
          />
          <button
            type="button"
            onClick={toggleVideoPlayback}
            aria-label={isUserPaused ? `Play ${project.name} video` : `Pause ${project.name} video`}
            className="absolute bottom-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[color-mix(in_srgb,var(--color-bg)_82%,transparent)] text-[var(--color-text)] backdrop-blur-sm transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] cursor-pointer"
          >
            {isUserPaused || !shouldPlayVideo ? (
              <Play className="h-3.5 w-3.5 ml-0.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </>
      ) : hasImage ? (
        <img
          src={project.image}
          alt={project.imageAlt ?? `${project.name} screenshot`}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-editorial)] group-hover/media:scale-[1.03]"
        />
      ) : (
        /* Neutral typographic cover — never presents a fabricated UI screenshot */
        <div
          className={cn(
            'relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[var(--color-surface-elevated)] via-[var(--color-surface)] to-[var(--color-bg-elevated)]',
            compact ? 'p-4' : 'p-6 sm:p-8',
          )}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-60" />

          <div className="relative flex items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
            <span className="truncate">{project.category}</span>
            <span
              className={cn(
                'h-1.5 w-1.5 shrink-0 rounded-full',
                project.status === 'Live Demo'
                  ? 'bg-[var(--color-accent)]'
                  : 'bg-[var(--color-text-muted)]',
              )}
              aria-hidden="true"
            />
          </div>

          <div className="relative flex flex-col gap-1.5">
            <span
              className={cn(
                'font-display font-medium tracking-[-0.035em] text-[var(--color-text)] leading-[1.05] transition-transform duration-500 ease-[var(--ease-editorial)] group-hover/media:translate-x-1',
                compact ? 'text-xl sm:text-2xl' : 'text-3xl sm:text-4xl lg:text-[2.75rem]',
              )}
            >
              {project.name}
            </span>
            {!compact && (
              <span className="font-editorial-italic text-lg sm:text-xl text-[var(--color-text-secondary)]">
                {project.status}
              </span>
            )}
          </div>

          <div className="relative flex items-center justify-between border-t border-[var(--color-border)] pt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
            <span>{project.group === 'professional' ? 'Client Work' : 'Independent Build'}</span>
            <span>Preview Pending</span>
          </div>
        </div>
      )}
    </div>
  );
}
