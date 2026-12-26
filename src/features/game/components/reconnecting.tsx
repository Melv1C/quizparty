import type { ReactNode } from 'react';

import { Panel } from '@/components/panel';

/** Keeps the screen of a lost connection as it was, but out of use, until the server answers again. */
export function Reconnecting({ isLost, children }: { isLost: boolean; children: ReactNode }) {
  return (
    <>
      <output>
        {isLost && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-border/70 p-4">
            <Panel className="px-6 py-5 text-center text-balance">
              <strong className="block text-3xl font-display">Connexion perdue…</strong>
              <span className="mt-1 block text-lg font-medium">Elle revient toute seule.</span>
            </Panel>
          </div>
        )}
      </output>
      <div inert={isLost}>{children}</div>
    </>
  );
}
