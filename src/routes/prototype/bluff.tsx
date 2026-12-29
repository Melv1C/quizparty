import { createFileRoute, redirect } from '@tanstack/react-router';

import { searchSchema } from '@/features/stage/prototype-bluff/model';
import { BluffPrototype } from '@/features/stage/prototype-bluff/page';

export const Route = createFileRoute('/prototype/bluff')({
  validateSearch: searchSchema,
  ssr: false,
  beforeLoad: () => {
    if (!import.meta.env.DEV) {
      // oxlint-disable-next-line typescript/only-throw-error -- TanStack Router redirects by throwing
      throw redirect({ to: '/' });
    }
  },
  component: Prototype,
});

function Prototype() {
  return <BluffPrototype params={Route.useSearch()} />;
}
