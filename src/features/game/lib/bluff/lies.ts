import * as z from 'zod';

import type { AnswerValue } from '@/features/game/lib/answer';
import type { RoundOf, RoundView } from '@/features/game/lib/round-view';
import { SITE_NAME } from '@/lib/site';

/** How many characters a lie has at most: it must fit on a sign. */
export const MAX_LIE_LENGTH = 26;

/** What a player of a bluff knows about their own lie. */
export const bluffSchema = z.object({
  /** What they wrote last, when someone had already taken it */
  takenLie: z.string().nullable(),
  /** Which of the choices is their own lie: they cannot vote for it */
  ownLie: z.int().nullable(),
  /** How many players believed their lie, once everyone knows */
  trapped: z.int().nullable(),
});

/** How many players voted for each of the `count` proposals. */
export const votesOn = (count: number, answers: (AnswerValue | null)[]) =>
  Array.from(
    { length: count },
    (_, proposal) => answers.filter(answer => answer === proposal).length,
  );

/** Who signs this proposal once it is known: the game itself when no player wrote it. */
export const authorOf = ({ authors }: Pick<RoundOf<'bluff'>, 'authors'>, proposal: number) =>
  authors[proposal] ?? SITE_NAME;

/** What the players of a bluff do at each of its two steps. */
export const bluffHintOf = ({ step }: Pick<RoundView, 'step'>) =>
  step === 'vote'
    ? 'Trouve la vraie réponse parmi les mensonges.'
    : 'Invente une fausse réponse pour piéger les autres.';
