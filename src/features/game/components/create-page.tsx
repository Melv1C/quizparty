import { Navigate } from '@tanstack/react-router';

import { PageLoading } from '@/components/layout/page-loading';
import { useGameSocket } from '@/features/game/lib/socket/use-game-socket';

import { TurnedAway } from './lobby/turned-away';
import { Reconnecting } from './reconnecting';

export function CreatePage() {
  const { message, isLost } = useGameSocket(() => ({ type: 'create' }));

  if (message?.type === 'created') {
    return <Navigate to="/jouer/$code" params={{ code: message.code }} replace />;
  }

  if (message?.type === 'turned-away') {
    return <TurnedAway reason={message.reason} />;
  }

  return (
    <Reconnecting isLost={isLost}>
      <PageLoading />
    </Reconnecting>
  );
}
