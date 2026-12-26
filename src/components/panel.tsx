import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

/** A sheet of paper on the floor, which keeps its own colours whatever the floor. */
export function Panel({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="panel"
      className={cn('rounded-3xl border-3 bg-card text-card-foreground shadow-platform', className)}
      {...props}
    />
  );
}
