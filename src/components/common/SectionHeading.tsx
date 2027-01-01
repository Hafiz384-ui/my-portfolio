import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeadingProps {
  eyebrow?: string;
  index?: string;
  title: string;
  emphasis?: string;
  titleSuffix?: string;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Editorial section heading using Space Grotesk with an optional
 * Instrument Serif italic word for restrained emphasis.
 */
export function SectionHeading({
  eyebrow,
  index,
  title,
  emphasis,
  titleSuffix,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        isCentered ? 'items-center text-center mx-auto max-w-3xl' : 'items-start max-w-3xl',
        className,
      )}
    >
      {(index || eyebrow) && (
        <div
          className={cn(
            'inline-flex items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase text-[var(--color-text-secondary)]',
          )}
        >
          {index && (
            <span className="text-[var(--color-accent)]" aria-hidden="true">
              {index}
            </span>
          )}
          {eyebrow && <span>{eyebrow}</span>}
        </div>
      )}

      <h2 className="font-display text-[length:var(--text-h2)] font-medium tracking-[-0.03em] leading-[1.05] text-[var(--color-text)]">
        {title}
        {emphasis && (
          <>
            {' '}
            <span className="font-editorial-italic text-[1.12em] font-normal text-[var(--color-text)]">
              {emphasis}
            </span>
          </>
        )}
        {titleSuffix && <> {titleSuffix}</>}
      </h2>

      {description && (
        <p className="text-[length:var(--text-body-lg)] leading-relaxed text-[var(--color-text-secondary)] max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
