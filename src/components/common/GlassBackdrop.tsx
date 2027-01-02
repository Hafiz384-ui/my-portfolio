import { cn } from '@/lib/utils';

export interface GlassBackdropProps {
  variant?: 'projects' | 'experience' | 'skills' | 'education';
  className?: string;
}

/**
 * Subtle static warm depth behind frosted glass card sections so backdrop blur
 * shows restrained, realistic tonal variation. Never affects horizontal scroll
 * or sticky positioning.
 */
export function GlassBackdrop({ variant = 'skills', className }: GlassBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      {variant === 'projects' && (
        <>
          <div
            className="absolute -left-32 top-[12%] h-[34rem] w-[34rem] rounded-full blur-[95px]"
            style={{ background: 'var(--glass-orb-ember)' }}
          />
          <div
            className="absolute -right-28 top-[38%] h-[38rem] w-[38rem] rounded-full blur-[105px]"
            style={{ background: 'var(--glass-orb-sand)' }}
          />
          <div
            className="absolute left-[22%] bottom-[16%] h-[30rem] w-[30rem] rounded-full blur-[100px]"
            style={{ background: 'var(--glass-orb-ember)' }}
          />
        </>
      )}

      {variant === 'experience' && (
        <>
          <div
            className="absolute right-[8%] top-[10%] h-[30rem] w-[30rem] rounded-full blur-[100px]"
            style={{ background: 'var(--glass-orb-ember)' }}
          />
          <div
            className="absolute left-[18%] bottom-[8%] h-[28rem] w-[28rem] rounded-full blur-[95px]"
            style={{ background: 'var(--glass-orb-sand)' }}
          />
        </>
      )}

      {variant === 'skills' && (
        <>
          <div
            className="absolute -left-24 top-[14%] h-[32rem] w-[32rem] rounded-full blur-[105px]"
            style={{ background: 'var(--glass-orb-sand)' }}
          />
          <div
            className="absolute right-[6%] top-[34%] h-[30rem] w-[30rem] rounded-full blur-[100px]"
            style={{ background: 'var(--glass-orb-ember)' }}
          />
          <div
            className="absolute left-[38%] -bottom-24 h-[28rem] w-[28rem] rounded-full blur-[100px]"
            style={{ background: 'var(--glass-orb-sand)' }}
          />
        </>
      )}

      {variant === 'education' && (
        <>
          <div
            className="absolute right-[12%] top-1/2 h-[24rem] w-[24rem] -translate-y-1/2 rounded-full blur-[95px]"
            style={{ background: 'var(--glass-orb-ember)' }}
          />
          <div
            className="absolute left-[28%] top-1/2 h-[22rem] w-[22rem] -translate-y-1/2 rounded-full blur-[90px]"
            style={{ background: 'var(--glass-orb-sand)' }}
          />
        </>
      )}
    </div>
  );
}

