import type { Game } from '@/features/game/engine/game';
import { play, type PlayMessage } from '@/features/game/engine/play';
import type { Question } from '@/features/game/engine/question';
import { moveOn as moveOnWith } from '@/features/game/engine/round';
import type { AnswerValue } from '@/features/game/lib/answer';

export const send = (
  game: Game,
  {
    secret = 'Léa',
    now = 0,
    questions = [],
    ...message
  }: PlayMessage & {
    secret?: string;
    now?: number;
    questions?: Question[];
  },
) =>
  play(game, {
    secret,
    message,
    now,
    draw: () => questions,
    count: () => questions.length,
    drawWorld: ([first = 'toy-box']) => first,
  });

export const start = (game: Game, questions: Question[], { secret = 'Léa', now = 0 } = {}) =>
  send(game, { type: 'start', length: 10, secret, questions, now });

export const answer = (game: Game, [secret, value]: [string, AnswerValue], now = 0) =>
  send(game, { type: 'answer', answer: value, secret, now });

export const moveOn = (game: Game, now: number) => moveOnWith(game, now, items => items);

/** The game this many steps later. A question goes on with the run, the fall, the reveal, then the ranking, which the captain ends. */
export const waitForSteps = (game: Game, count = 1) => {
  let next = game;

  for (let i = 0; i < count; i += 1) {
    const { round, captain } = next;

    next =
      round?.step === 'ranking'
        ? send(next, { type: 'skip', secret: captain ?? '', now: round.beganAt + 1000 })
        : moveOn(next, round?.endsAt ?? 0);
  }

  return next;
};
