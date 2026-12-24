import type { ReactNode } from 'react';

/** Keeps the screen of a lost connection as it was, but out of use, until the server answers again. */
export function Reconnecting({ isLost, children }: { isLost: boolean; children: ReactNode }) {
  return (
    <>
      {isLost && (
        <output className="fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-center bg-foreground text-2xl font-display text-background">
          Connexion perdue, on réessaie…
        </output>
      )}
      <div inert={isLost}>{children}</div>
    </>
  );
}
