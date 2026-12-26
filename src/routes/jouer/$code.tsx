import { createFileRoute } from '@tanstack/react-router';

import { PhonePage } from '@/features/game/components/phone-page';

export const Route = createFileRoute('/jouer/$code')({
  validateSearch: ({ ecran }) => (ecran === 'tele' ? { ecran } : {}),
  component: PlayPage,
});

function PlayPage() {
  const code = Route.useParams({ select: params => params.code });
  const isByTv = Route.useSearch({ select: ({ ecran }) => ecran === 'tele' });

  return <PhonePage key={code} code={code} isByTv={isByTv} />;
}
