import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ContainerSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ContainerProps<T extends ElementType = 'div'> {
  as?: T;
  size?: ContainerSize;
  className?: string;
  children: ReactNode;
}

const sizeClasses: Record<ContainerSize, string> = {
  sm: 'max-w-[var(--container-sm)]',
  md: 'max-w-[var(--container-md)]',
  lg: 'max-w-[var(--container-lg)]',
  xl: 'max-w-[var(--container-xl)]',
};

export function Container<T extends ElementType = 'div'>({
  as,
  size = 'lg',
  className,
  children,
  ...rest
}: ContainerProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof ContainerProps<T>>) {
  const Component = as ?? 'div';

  return (
    <Component
      className={cn(
        'mx-auto w-full px-[var(--container-px)]',
        sizeClasses[size],
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
