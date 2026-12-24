import { createFileRoute } from '@tanstack/react-router';

import { TvPage } from '@/features/game/components/tv-page';

export const Route = createFileRoute('/tv')({
  component: TvPage,
});
