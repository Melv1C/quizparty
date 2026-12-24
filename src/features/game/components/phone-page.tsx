import { useEffect } from 'react';

import { FullPageMessage } from '@/components/full-page-message';
import { HomeButton } from '@/components/layout/not-found';
import { PageLoading } from '@/components/layout/page-loading';
import type { AnswerValue } from '@/features/game/lib/answer';
import type { Length } from '@/features/game/lib/length';
import { MAX_NAME_LENGTH, type Refusal, type ServerMessage } from '@/features/game/lib/messages';
import { useGameSocket } from '@/features/game/lib/use-game-socket';

import { ConnectionLost } from './connection-lost';
import { PhoneRound } from './phone-round';
import { StartForm } from './start-form';
import { TextForm } from './text-form';

const REFUSALS: Record<Refusal, string> = {
  'name-empty': 'Écris ton prénom pour rejoindre la partie.',
  'name-taken': 'Ce prénom est déjà pris. Choisis-en un autre.',
  'game-full': 'La partie est complète : 12 joueurs maximum.',
};

const secretKey = (code: string) => `secret-${code}`;

/** Everything a player sees on their phone. */
export function PhonePage({ code }: { code: string }) {
  const { message, isLost, send } = useGameSocket(() => ({
    type: 'enter',
    code,
    secret: localStorage.getItem(secretKey(code)),
  }));

  useEffect(() => {
    if (message?.type === 'player') {
      localStorage.setItem(secretKey(code), message.secret);
    }
  }, [code, message]);

  if (isLost) {
    return <ConnectionLost />;
  }

  return (
    <PhoneScreen
      code={code}
      message={message}
      onJoin={name => {
        send({ type: 'join', name });
      }}
      onStart={length => {
        send({ type: 'start', length });
      }}
      onAnswer={answer => {
        send({ type: 'answer', answer });
      }}
      onAccept={answer => {
        send({ type: 'accept', answer });
      }}
    />
  );
}

function PhoneScreen({
  code,
  message,
  onJoin,
  onStart,
  onAnswer,
  onAccept,
}: {
  code: string;
  message: ServerMessage | undefined;
  onJoin: (name: string) => void;
  onStart: (length: Length) => void;
  onAnswer: (answer: AnswerValue) => void;
  onAccept: (answer: string) => void;
}) {
  if (message?.type === 'unknown-game') {
    return (
      <FullPageMessage title="Partie introuvable" actions={<HomeButton />}>
        Aucune partie n’a le code {code}. Vérifie le code sur la télé.
      </FullPageMessage>
    );
  }

  if (message?.type === 'name-needed') {
    return (
      <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-6 py-16">
        <h1 className="mb-8 text-center text-4xl font-display">Qui es-tu ?</h1>
        <TextForm
          label="Ton prénom"
          action="Rejoindre la partie"
          autoComplete="given-name"
          maxLength={MAX_NAME_LENGTH}
          error={message.refusal === null ? undefined : REFUSALS[message.refusal]}
          onSend={onJoin}
        />
      </main>
    );
  }

  if (message?.type !== 'player') {
    return <PageLoading />;
  }

  if (message.round !== null) {
    return (
      <PhoneRound
        player={message}
        round={message.round}
        onStart={onStart}
        onAnswer={onAnswer}
        onAccept={onAccept}
      />
    );
  }

  if (!message.isCaptain) {
    return (
      <FullPageMessage title={`Bienvenue, ${message.name} !`}>
        Regarde la télé : ton personnage t’y attend.
      </FullPageMessage>
    );
  }

  return (
    <FullPageMessage
      title={`Bienvenue, ${message.name} !`}
      actions={
        <StartForm action="Lancer la partie" canStart={message.canStart} onStart={onStart} />
      }
    >
      Tu es capitaine : c’est toi qui lances la partie, dès que vous êtes au moins deux.
    </FullPageMessage>
  );
}
