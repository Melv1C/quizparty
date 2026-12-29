import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-semibold motion-safe:transition-all cursor-pointer touch-manipulation select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring focus-visible:ring-[3px] aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          'border-2 bg-primary text-primary-foreground shadow-block hover:bg-primary/90 motion-safe:active:translate-y-1 active:shadow-none disabled:border-border/40 disabled:bg-secondary disabled:text-secondary-foreground/75 disabled:opacity-100 disabled:shadow-none',
        destructive:
          'border-2 bg-destructive text-destructive-foreground shadow-block motion-safe:active:translate-y-1 active:shadow-none hover:bg-destructive/90',
        outline:
          'border-2 bg-card text-card-foreground shadow-block motion-safe:active:translate-y-1 active:shadow-none hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        secondary:
          'border-2 bg-secondary text-secondary-foreground shadow-block motion-safe:active:translate-y-1 active:shadow-none hover:bg-secondary/80',
        ghost: 'hover:bg-foreground/10 active:bg-foreground/15 aria-expanded:bg-foreground/15',
        link: 'text-primary underline-offset-4 hover:underline',
        playing: 'border-2 bg-sun text-card-foreground disabled:opacity-100',
        option:
          'border-2 border-transparent bg-secondary text-secondary-foreground hover:border-border/40 aria-pressed:border-border aria-pressed:bg-sun aria-pressed:shadow-block disabled:bg-transparent',
        segment:
          'border-2 border-transparent text-secondary-foreground hover:border-border/40 aria-pressed:border-border aria-pressed:bg-sun aria-pressed:shadow-block',
        switch:
          'relative border-2 border-border/20 text-muted-foreground line-through decoration-foreground/50 after:absolute after:-inset-1.5 hover:border-border/40 aria-pressed:border-border aria-pressed:bg-secondary aria-pressed:text-secondary-foreground aria-pressed:no-underline aria-pressed:[&_svg]:text-primary disabled:opacity-100 disabled:aria-pressed:border-transparent [&_svg]:stroke-3',
        tab: 'text-muted-foreground hover:text-foreground aria-selected:bg-foreground aria-selected:text-card',
        platform:
          'border-3 bg-(--paint) text-card-foreground shadow-platform hover:brightness-105 motion-safe:active:translate-y-1.5 active:shadow-none disabled:border-transparent disabled:bg-foreground/10 disabled:text-foreground disabled:opacity-100 disabled:shadow-none disabled:aria-pressed:border-border disabled:aria-pressed:bg-(--paint) disabled:aria-pressed:text-card-foreground aria-pressed:ring-4 aria-pressed:ring-card',
      },
      size: {
        default: 'h-11 px-4 py-2 has-[>svg]:px-3',
        lg: "h-14 px-6 text-lg font-bold has-[>svg]:px-5 [&_svg:not([class*='size-'])]:size-5",
        tv: "h-16 px-6 text-2xl [&_svg:not([class*='size-'])]:size-8",
        corner: 'h-8 rounded-none rounded-tr-xl px-4 text-xl font-normal',
        icon: 'size-11',
        'tv-icon': "size-11 [&_svg:not([class*='size-'])]:size-7",
        gesture: 'h-gesture flex-col gap-1 px-0 text-sm/none',
        line: 'h-11 grow rounded-full rounded-bl-none px-3.5 roomy:text-base',
        swatch: 'h-12 w-full rounded-xl px-0',
        theme: 'h-9 gap-1 rounded-full px-2.5',
        world: 'h-auto min-h-18 w-full flex-col gap-1 whitespace-normal px-0 py-1.5 text-xs/tight',
        fold: "h-auto min-h-11 w-full justify-between whitespace-normal px-3 py-2 text-left text-base [&_svg:not([class*='size-'])]:size-5",
        start: 'h-auto min-h-14 w-full flex-col gap-0.5 px-6 py-2 text-lg/tight font-bold',
        place: 'h-auto min-h-20 flex-col gap-1.5 whitespace-normal px-2 py-3 text-base/tight',
        tab: 'h-11 flex-1 rounded-xl px-2',
        path: "h-auto w-full justify-start gap-3 whitespace-normal rounded-3xl px-5 py-4 text-left shrink [&_svg:not([class*='size-'])]:size-8",
        choice:
          'h-auto min-h-platform w-full justify-start gap-4 whitespace-normal rounded-2xl px-4 py-1.5 text-left font-bold shrink',
        'choice-compact':
          'h-auto min-h-14 w-full justify-start gap-2 whitespace-normal rounded-2xl px-1.5 py-1.5 @max-xs:min-h-11 lying:min-h-12 text-left text-base/tight font-bold shrink roomy:min-h-20 roomy:text-xl/tight',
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
