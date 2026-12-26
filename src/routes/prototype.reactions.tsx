// PROTOTYPE, throwaway. Delete with src/features/reactions-prototype/.
import { ClientOnly, createFileRoute, notFound } from '@tanstack/react-router';
import { lazy, Suspense } from 'react';
import * as z from 'zod';

const Host = lazy(async () => ({
  default: (await import('@/features/reactions-prototype/host')).Host,
}));

const TvFrame = lazy(async () => ({
  default: (await import('@/features/reactions-prototype/tv-frame')).TvFrame,
}));

const PhoneFrame = lazy(async () => ({
  default: (await import('@/features/reactions-prototype/phone-frame')).PhoneFrame,
}));

export const Route = createFileRoute('/prototype/reactions')({
  validateSearch: z.object({
    variant: z.enum(['V3', 'V2', 'A', 'B', 'C']).optional().catch(undefined),
    moment: z
      .enum(['lobby', 'right', 'wrong', 'text', 'ranking', 'podium'])
      .optional()
      .catch(undefined),
    players: z.literal([6, 12]).optional().catch(undefined),
    captain: z.boolean().optional().catch(undefined),
    screen: z.enum(['tv', 'phone']).optional().catch(undefined),
    channel: z.string().optional().catch(undefined),
  }),
  beforeLoad: () => {
    if (import.meta.env.PROD) {
      throw notFound();
    }
  },
  component: ReactionsPrototype,
});

function ReactionsPrototype() {
  const {
    variant = 'V3',
    moment = 'wrong',
    players = 6,
    captain = false,
    screen,
    channel = '',
  } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <ClientOnly>
      <Suspense>
        {screen === 'tv' && <TvFrame channel={channel} />}
        {screen === 'phone' && <PhoneFrame channel={channel} />}
        {screen === undefined && (
          <Host
            variant={variant}
            moment={moment}
            count={players}
            isCaptain={captain}
            onChange={next => {
              void navigate({
                search: { variant, moment, players, captain, ...next },
                replace: true,
              });
            }}
          />
        )}
      </Suspense>
    </ClientOnly>
  );
}
