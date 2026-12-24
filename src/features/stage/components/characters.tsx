import type { AnswerValue } from '@/features/game/lib/answer';
import { formatNumber } from '@/features/game/lib/number';
import type { TvPlayer } from '@/features/game/lib/round-view';
import { homeOf } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';

import { Character } from './character';

const COLOURS = [
  '#e6332a',
  '#2f6bff',
  '#ffc21a',
  '#1fa84a',
  '#ff7a1a',
  '#8b3fe0',
  '#ff6fb5',
  '#19c5d1',
  '#8a5a34',
  '#a8d92b',
  '#f4f1e8',
  '#33324a',
];

/** Everyone on the stage, each in their colour, with their answer when the scene shows it. */
export function Characters({
  players,
  step,
  partOf,
  shows,
}: {
  players: TvPlayer[];
  step: Part['step'];
  partOf: (index: number) => Partial<Part>;
  shows?: 'number' | 'sign';
}) {
  const isLastAt = (answer: AnswerValue, index: number) =>
    players.findLastIndex(other => other.answer === answer) === index;

  return players.map(({ name, answer, gain, isConnected }, index) => (
    <Character
      key={name}
      name={name}
      number={
        shows === 'number' && typeof answer === 'number' && isLastAt(answer, index)
          ? formatNumber(answer)
          : null
      }
      sign={
        shows === 'sign' && answer !== null ? { text: String(answer), isRight: gain > 0 } : null
      }
      colour={COLOURS[index] ?? '#ffffff'}
      isGhost={!isConnected}
      part={{
        step,
        home: homeOf(index),
        target: homeOf(index),
        outcome: 'falls',
        ...partOf(index),
      }}
    />
  ));
}
