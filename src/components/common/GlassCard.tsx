import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface GlassCardProps {
  children: ReactNode;
  variant?: 'default' | 'stacked';
  className?: string;
}

/**
 * Reusable architectural frosted white glass surface for existing card elements.
 * Renders the same translucent white glass identity across both dark and light themes
 * with four-edge specular reflections and ambient depth.
 */
export function GlassCard({ children, variant = 'default', className }: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass-card',
        variant === 'stacked' && 'glass-card--stacked',
        className,
      )}
    >
      {children}
    </div>
  );
}
