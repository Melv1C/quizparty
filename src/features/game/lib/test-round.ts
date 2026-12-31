import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';

const ROUND = {
  step: 'reveal',
  text: 'Question',
  timeLeft: 0,
  fullTime: 20_000,
  isPaused: false,
  explanation: null,
  position: 1,
  total: 10,
  isLast: false,
} as const;

export const choiceRound = (choices: string[], rightAnswer: number) =>
  ({ ...ROUND, type: 'choice', choices, rightAnswer }) satisfies RoundView;

export const bluffRound = (choices: string[], rightAnswer: number) =>
  ({
    ...ROUND,
    type: 'bluff',
    choices,
    authors: choices.map(() => null),
    rightAnswer,
  }) satisfies RoundView;

export const numberRound = (rightAnswer: number) =>
  ({ ...ROUND, type: 'number', unit: null, rightAnswer }) satisfies RoundView;

export const textRound = (rightAnswer: string) =>
  ({ ...ROUND, type: 'text', rightAnswer }) satisfies RoundView;

export const playerWith = (answer: TvPlayer['answer'], gain = 0, faster = 0) =>
  ({
    name: 'Léa',
    look: { colour: 'red', hat: 'crown', face: 'happy' },
    points: 0,
    isConnected: true,
    isWaiting: false,
    hasAnswered: answer !== null,
    answer,
    faster,
    gain,
    isRight: gain > 0,
    place: 1,
    placeBefore: 1,
    move: 0,
    gesture: null,
    line: null,
  }) satisfies TvPlayer;
