import { FullPageMessage } from '@/components/full-page-message';
import { Button } from '@/components/ui/button';
import { Mascot } from '@/features/character/components/mascot';
import type { ServerMessage } from '@/features/game/lib/messages';
import { MAX_CONNECTIONS, MAX_GAMES } from '@/features/game/lib/socket/fair-share';
import { typeset } from '@/features/game/lib/wording';

type Reason = Extract<ServerMessage, { type: 'turned-away' }>['reason'];

const MESSAGES: Record<Reason, { title: string; text: string }> = {
  'too-many-games': {
    title: 'Trop de parties lancées',
    text: `Ta connexion internet a déjà ${MAX_GAMES} parties. Une partie que tout le monde a quittée compte encore pendant une heure.`,
  },
  'no-code-left': {
    title: 'Plus de place',
    text: 'Tous les codes de partie sont pris. Réessaie un peu plus tard.',
  },
  'too-many-connections': {
    title: 'Trop d’écrans ouverts',
    text: `Ta connexion internet a déjà ${MAX_CONNECTIONS} écrans ouverts. Ferme des pages du jeu : celle-ci reprend toute seule.`,
  },
  'too-many-attempts': {
    title: 'Trop de connexions',
    text: 'Ta connexion internet vient d’ouvrir trop d’écrans. Attends une minute : celui-ci reprend tout seul.',
  },
  'too-many-codes': {
    title: 'Trop de codes essayés',
    text: 'Ta connexion internet a essayé trop de codes sans partie. Réessaie dans quelques minutes.',
  },
};

/** Why the server gives this screen no game, or no connection. */
export function TurnedAway({ reason }: { reason: Reason }) {
  const { title, text } = MESSAGES[reason];

  return (
    <FullPageMessage
      title={title}
      picture={<Mascot face="sad" />}
      actions={
        <Button
          size="lg"
          onClick={() => {
            location.reload();
          }}
        >
          Réessayer
        </Button>
      }
    >
      {typeset(text)}
    </FullPageMessage>
  );
}
