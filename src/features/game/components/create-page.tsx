import { Navigate } from '@tanstack/react-router';

import { PageLoading } from '@/components/layout/page-loading';
import { useGameSocket } from '@/features/game/lib/use-game-socket';

import { Reconnecting } from './reconnecting';

/** Creates a game without a TV, then goes on to its page, where the creator is the first to join. */
export function CreatePage() {
  const { message, isLost } = useGameSocket(() => ({ type: 'create' }));

  if (message?.type === 'created') {
    return <Navigate to="/jouer/$code" params={{ code: message.code }} replace />;
  }

  return (
    <Reconnecting isLost={isLost}>
      <PageLoading />
    </Reconnecting>
  );
}
