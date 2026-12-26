import { createFileRoute } from '@tanstack/react-router';

import { CreatePage } from '@/features/game/components/create-page';

export const Route = createFileRoute('/creer')({
  component: CreatePage,
});
