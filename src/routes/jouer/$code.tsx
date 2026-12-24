import { createFileRoute } from '@tanstack/react-router';

import { PhonePage } from '@/features/game/components/phone-page';

export const Route = createFileRoute('/jouer/$code')({
  component: PlayPage,
});

function PlayPage() {
  const code = Route.useParams({ select: params => params.code });

  return <PhonePage key={code} code={code} />;
}
