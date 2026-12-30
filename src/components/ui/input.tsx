import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const inputVariants = cva(
  'w-full min-w-0 rounded-2xl border-2 border-input bg-card px-4 text-center text-card-foreground outline-none motion-safe:transition-[color,box-shadow] placeholder:text-muted-foreground/40 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring aria-invalid:border-destructive',
  {
    variants: {
      variant: {
        default: 'h-14 text-xl font-semibold',
        code: 'h-18 flex-1 indent-code text-3xl font-extrabold tracking-code tabular-nums',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

function Input({
  className,
  type,
  variant,
  ...props
}: React.ComponentProps<'input'> & VariantProps<typeof inputVariants>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(inputVariants({ variant, className }))}
      {...props}
    />
  );
}

export { Input };
