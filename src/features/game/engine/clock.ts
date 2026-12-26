import type { Game, Round } from './game';

/** When the step ends by itself: null without a round, at the ranking, on the podium and during a pause. */
export const stepEndOf = ({ round }: Game) =>
  round === null || round.pausedAt !== null ? null : round.endsAt;

/** The time until the step ends, in milliseconds. It stands still during a pause. */
export const timeLeft = ({ endsAt, pausedAt }: Round, now: number) =>
  endsAt === null ? 0 : Math.max(0, endsAt - (pausedAt ?? now));

export const pauseGame = (game: Game, now: number) =>
  game.round === null || stepEndOf(game) === null
    ? game
    : { ...game, round: { ...game.round, pausedAt: now } };

/** Go on with the time that was left at the pause. */
export const resumeGame = (game: Game, now: number) => {
  const { round } = game;

  return round === null || round.pausedAt === null
    ? game
    : {
        ...game,
        round: {
          ...round,
          endsAt: now + timeLeft(round, now),
          reactionsAt: round.reactionsAt === null ? null : round.reactionsAt + now - round.pausedAt,
          pausedAt: null,
        },
      };
};
