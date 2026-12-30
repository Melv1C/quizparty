import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

const SHAPES = {
  lobby: 'aspect-10/9 short:aspect-4/3 sm:aspect-4/3',
  cast: 'aspect-2/1',
};

/** A page under a picture of the stage: the whole `lobby` with the name of the game, or only its `cast`. It is a picture because Three.js is too heavy for a page that only leads to a game. `className` arranges its content. */
export function StagePage({
  picture,
  className,
  children,
}: {
  picture: keyof typeof SHAPES;
  className: string;
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-dvh flex-col lying:flex-row">
      <picture
        className={cn(
          'relative bg-primary lg:landscape:aspect-auto lg:landscape:flex-1 lying:aspect-auto lying:w-1/2',
          SHAPES[picture],
        )}
      >
        <source
          media="(min-width: 64rem) and (orientation: landscape)"
          srcSet={`/pictures/${picture}-wide.webp`}
        />
        <img
          src={`/pictures/${picture}.webp`}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover lg:landscape:object-top"
        />
      </picture>
      <div className="flex flex-1 flex-col justify-center border-t-3 px-safe lg:landscape:flex-none lying:border-t-0 lying:border-l-3 lying:pl-0">
        <div className={cn('mx-auto flex w-full max-w-md flex-col p-5 lying:p-4', className)}>
          {children}
        </div>
      </div>
    </main>
  );
}
