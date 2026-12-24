import type { Game, Round } from './engine';
import type { ServerMessage } from './messages';
import { canStart, gainOf, timeLeft } from './round';
import type { RoundView } from './round-view';

const roundView = (round: Round, now: number) =>
  ({
    step: round.step,
    text: round.question.text,
    choices: round.question.choices,
    timeLeft: timeLeft(round, now),
    rightChoice: round.step === 'reveal' ? round.question.rightChoice : null,
  }) satisfies RoundView;

/** What the TV shows. */
export function tvView({ code, players, round }: Game, now: number) {
  return {
    type: 'tv',
    code,
    players: players.map(({ secret, name, points }) => {
      const answer = round?.answers.get(secret) ?? null;

      return {
        name,
        points,
        hasAnswered: answer !== null,
        choice: round === null || round.step === 'question' ? null : (answer?.choice ?? null),
        gain: round === null ? 0 : gainOf(round, secret),
      };
    }),
    round: round === null ? null : roundView(round, now),
  } satisfies ServerMessage;
}

/** What the phone that holds `secret` shows. */
export function playerView(game: Game, secret: string, now: number) {
  const { players, round } = game;
  const index = players.findIndex(player => player.secret === secret);
  const player = players[index];

  if (player === undefined) {
    return { type: 'name-needed', refusal: null } satisfies ServerMessage;
  }

  const hasRound = round !== null && round.answers.has(secret);

  return {
    type: 'player',
    name: player.name,
    isCaptain: index === 0,
    secret,
    canStart: canStart(game, secret),
    points: player.points,
    choice: round?.answers.get(secret)?.choice ?? null,
    gain: hasRound ? gainOf(round, secret) : 0,
    round: hasRound ? roundView(round, now) : null,
  } satisfies ServerMessage;
}
