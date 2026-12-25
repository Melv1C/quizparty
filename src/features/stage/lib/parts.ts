import type { AnswerValue } from '@/features/game/lib/answer';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';

import { homeOf, PLATFORM, platformX, spread } from './layout';
import { PODIUM } from './podium';
import { layRuler, standOn } from './ruler';

const spotOn = (choice: number, rank: number) =>
  [
    platformX(choice) + spread(rank, 3, 1.7),
    PLATFORM.z + 2.2 - Math.floor(rank / 3) * 1.4,
  ] satisfies [number, number];

/** The part of a player on the podium, or in front of it. */
export const finishOf = (players: TvPlayer[], index: number) => {
  const place = players[index]?.place;
  const block = PODIUM.find(other => other.place === place);

  if (block === undefined) {
    return { home: homeOf(index) };
  }

  const rank = players.slice(0, index).filter(other => other.place === place).length;
  const perRow = Math.min(3, players.filter(other => other.place === place).length);

  const home = [
    block.x + spread(rank, perRow, 1.7),
    PLATFORM.z + 1.4 - Math.floor(rank / 3) * 1.4,
  ] satisfies [number, number];

  return {
    home,
    ground: block.top,
    delay: block.delay,
    outcome: place === 1 ? ('wins' as const) : ('stays' as const),
  };
};

/** The ruler that fits the answers, and the part of each player on it. */
export const playOnRuler = (players: TvPlayer[], rightAnswer: number | null) => {
  const answers = players.map(({ answer }) => (typeof answer === 'number' ? answer : null));
  const given = answers.filter(answer => answer !== null);
  const runRuler = layRuler(given);
  const ruler = rightAnswer === null ? runRuler : layRuler([...given, rightAnswer]);
  const [runEnds, spots] = [standOn(runRuler, answers), standOn(ruler, answers)];
  const bestGain = Math.max(...players.map(({ gain }) => gain));

  const partOf = (index: number) => {
    const [spot, runEnd] = [spots[index], runEnds[index]];

    return spot && runEnd
      ? {
          target: spot,
          runEnd,
          outcome: players[index]?.gain === bestGain ? ('wins' as const) : ('stays' as const),
        }
      : {};
  };

  return { ruler, partOf };
};

/** The part of each player on the platforms of the choices. */
export const playOnPlatforms =
  (players: TvPlayer[], rightAnswer: AnswerValue | null) => (index: number) => {
    const answer = players[index]?.answer ?? null;

    if (typeof answer !== 'number') {
      return {};
    }

    const rank = players.slice(0, index).filter(other => other.answer === answer).length;

    return {
      target: spotOn(answer, rank),
      outcome: answer === rightAnswer ? ('wins' as const) : ('falls' as const),
    };
  };

/** Where the right answer of this round is, when it has one place. */
export const focusOf = (players: TvPlayer[], { type, step, rightAnswer }: RoundView) => {
  if (step === 'podium') {
    return 0;
  }

  if (typeof rightAnswer !== 'number') {
    return null;
  }

  return type === 'number'
    ? playOnRuler(players, rightAnswer).ruler.xOf(rightAnswer)
    : platformX(rightAnswer);
};
