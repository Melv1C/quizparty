import type { Game, Round } from './engine';
import type { ServerMessage } from './messages';
import { canStart, timeLeft } from './round';
import type { RoundView } from './round-view';
import { gainOf, isRevealed, rankingOf } from './score';

const roundView = (round: Round, now: number) =>
  ({
    step: round.step,
    text: round.question.text,
    choices: round.question.choices,
    timeLeft: timeLeft(round, now),
    rightChoice: isRevealed(round) ? round.question.rightChoice : null,
    funFact: isRevealed(round) ? round.question.funFact : null,
    isLast: round.upcoming.length === 0,
  }) satisfies RoundView;

/** What the TV shows. */
export function tvView(game: Game, now: number) {
  const { code, players, round } = game;
  const ranking = rankingOf(game);

  return {
    type: 'tv',
    code,
    players: players.map(({ secret, name, points }) => {
      const { place, move } = ranking(secret);
      const answer = round?.answers.get(secret) ?? null;

      return {
        name,
        points,
        hasAnswered: answer !== null,
        choice: round === null || round.step === 'question' ? null : (answer?.choice ?? null),
        gain: round === null ? 0 : gainOf(round, secret),
        place,
        move,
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
    place: rankingOf(game)(secret).place,
    choice: round?.answers.get(secret)?.choice ?? null,
    gain: hasRound ? gainOf(round, secret) : 0,
    round: hasRound ? roundView(round, now) : null,
  } satisfies ServerMessage;
}
