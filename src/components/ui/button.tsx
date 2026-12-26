import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold motion-safe:transition-all cursor-pointer disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          'border-2 bg-primary text-primary-foreground shadow-block hover:bg-primary/90 motion-safe:active:translate-y-1 active:shadow-none',
        destructive:
          'border-2 bg-destructive text-destructive-foreground shadow-block motion-safe:active:translate-y-1 active:shadow-none hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40',
        outline:
          'border-2 bg-card shadow-block motion-safe:active:translate-y-1 active:shadow-none hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        secondary:
          'border-2 bg-secondary text-secondary-foreground shadow-block motion-safe:active:translate-y-1 active:shadow-none hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
        link: 'text-primary underline-offset-4 hover:underline',
        playing: 'border-2 bg-primary text-primary-foreground disabled:opacity-100',
        swatch:
          'border-2 border-transparent bg-secondary aria-pressed:border-border aria-pressed:bg-card aria-pressed:shadow-block disabled:opacity-20',
      },
      size: {
        default: 'h-10 px-4 py-2 has-[>svg]:px-3 md:h-9',
        xs: 'h-8 gap-1.5 px-3 text-xs has-[>svg]:px-2.5',
        sm: 'h-8 gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-13 px-6 text-base has-[>svg]:px-5',
        tv: "h-16 px-6 text-2xl [&_svg:not([class*='size-'])]:size-8",
        corner: 'h-8 rounded-none rounded-tr-xl px-4 text-xl font-normal',
        icon: 'size-10 md:size-9',
        gesture: 'h-18 flex-col gap-1 px-0',
        line: 'h-11 grow rounded-full rounded-bl-none px-3.5',
        swatch: 'h-13 w-full rounded-2xl px-0',
        choice:
          'h-auto min-h-18 w-full justify-start gap-4 whitespace-normal rounded-2xl px-5 py-3 text-left text-lg shrink aria-pressed:opacity-100',
        'choice-compact':
          'h-auto min-h-14 w-full justify-start gap-3 whitespace-normal rounded-2xl px-3 py-1.5 text-left text-base shrink aria-pressed:opacity-100',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
