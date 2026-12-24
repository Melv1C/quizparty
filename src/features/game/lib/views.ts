import type { Game, Round } from './engine';
import type { ServerMessage } from './messages';
import { canStart, timeLeft } from './round';
import type { RoundView } from './round-view';
import { gainOf, isRevealed, rankingOf, refusedAnswersOf } from './score';

const roundView = (round: Round, now: number) => {
  const { step, question, upcoming } = round;

  const view = {
    step,
    text: question.text,
    timeLeft: timeLeft(round, now),
    isPaused: round.pausedAt !== null,
    rightAnswer: isRevealed(round) ? question.rightAnswer : null,
    funFact: isRevealed(round) ? question.funFact : null,
    isLast: upcoming.length === 0,
  };

  if (question.type === 'text') {
    return { ...view, type: question.type } satisfies RoundView;
  }

  return (
    question.type === 'number'
      ? { ...view, type: question.type, unit: question.unit ?? null }
      : { ...view, type: question.type, choices: question.choices }
  ) satisfies RoundView;
};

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
        answer: round === null || round.step === 'question' ? null : (answer?.value ?? null),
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
  const { players, kicked, round } = game;

  if (kicked.includes(secret)) {
    return { type: 'kicked' } satisfies ServerMessage;
  }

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
    answer: round?.answers.get(secret)?.value ?? null,
    gain: hasRound ? gainOf(round, secret) : 0,
    refusedAnswers: index === 0 && round?.step === 'reveal' ? refusedAnswersOf(round) : [],
    kickable: index === 0 ? players.slice(1).map(({ name }) => name) : [],
    round: hasRound ? roundView(round, now) : null,
  } satisfies ServerMessage;
}
