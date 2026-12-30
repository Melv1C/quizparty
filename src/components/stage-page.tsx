import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

const SHAPES = {
  lobby: 'portrait:aspect-10/9 portrait:short:aspect-4/3 portrait:sm:aspect-4/3',
  cast: 'portrait:aspect-2/1',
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
        className={cn('relative bg-primary landscape:min-h-40 landscape:flex-1', SHAPES[picture])}
      >
        <source
          media="(orientation: landscape) and (min-height: 30.01rem)"
          srcSet={`/pictures/${picture}-wide.webp`}
        />
        <img
          src={`/pictures/${picture}.webp`}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover landscape:object-top"
        />
      </picture>
      <div className="flex flex-1 flex-col justify-center border-t-3 px-safe landscape:flex-none lying:flex-1 lying:border-t-0 lying:border-l-3 lying:pl-0">
        <div className={cn('mx-auto flex w-full max-w-md flex-col p-5 lying:p-4', className)}>
          {children}
        </div>
      </div>
    </main>
  );
}
