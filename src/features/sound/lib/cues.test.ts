import { describe, expect, it } from 'vite-plus/test';

import { newGame, type Game } from '@/features/game/engine/game';
import type { PlayMessage } from '@/features/game/engine/play';
import type { Question } from '@/features/game/engine/question';
import { answer, send, start, waitForSteps } from '@/features/game/engine/test/game';
import { join, lobbyWith } from '@/features/game/engine/test/lobby';
import { tvView } from '@/features/game/engine/views';

import { cuesBetween, fallsBetween, musicOf } from './cues';

const QUESTION: Question = {
  type: 'text',
  text: 'Quelle est la capitale de la Wallonie ?',
  rightAnswer: 'Namur',
  variants: [],
  theme: 'Géographie',
  explanation: 'Le Parlement wallon y siège.',
};

const lobby = lobbyWith(['Léa', 'Tom']);

const question = start(lobby, [QUESTION]);

const hear = (before: Game, after: Game, now = 0) =>
  cuesBetween(tvView(before, now), tvView(after, now));

const musicIn = (game: Game) => musicOf(tvView(game, 0));

describe('the sounds of the TV', () => {
  it('greets a player who joins, not one who leaves', () => {
    const empty = newGame('4821', 'tv', true);

    expect(hear(empty, join(empty, 'Léa'))).toStrictEqual(['join']);

    expect(hear(join(empty, 'Léa'), empty)).toStrictEqual([]);
  });

  it('marks the first answer of each player, not a change of mind', () => {
    const answered = answer(question, ['Léa', 'Liège']);

    expect(hear(question, answered)).toStrictEqual(['answer']);

    expect(hear(answered, answer(answered, ['Léa', 'Namur']))).toStrictEqual([]);
  });

  it('follows the round, from the run to the podium', () => {
    const run = waitForSteps(answer(question, ['Léa', 'Namur']));
    const fall = waitForSteps(run);
    const reveal = waitForSteps(fall);

    expect(hear(question, run)).toStrictEqual(['run']);

    expect(hear(run, fall)).toStrictEqual([]);

    expect(hear(fall, reveal)).toStrictEqual(['right']);

    expect(hear(reveal, reveal)).toStrictEqual([]);

    expect(hear(reveal, waitForSteps(reveal))).toStrictEqual(['podium']);
  });

  it('times one sound for each wrong answer, once', () => {
    const run = waitForSteps(answer(question, ['Léa', 'Namur']));
    const fall = waitForSteps(run);

    const fallsFrom = (before: Game) => fallsBetween(tvView(before, 0), tvView(fall, 0));

    expect(fallsFrom(run)).toHaveLength(1);
    expect(fallsFrom(fall)).toStrictEqual([]);
  });

  it('goes from the reveal to the ranking when questions remain', () => {
    const questions = [QUESTION, { ...QUESTION, text: 'Et celle de la Flandre ?' }];
    const reveal = waitForSteps(start(lobby, questions), 3);

    expect(hear(reveal, waitForSteps(reveal))).toStrictEqual(['ranking']);
  });

  it('celebrates only when someone is right, also after a correction', () => {
    const fall = waitForSteps(answer(question, ['Léa', 'La ville de la citadelle']), 2);
    const reveal = waitForSteps(fall);

    expect(hear(fall, reveal)).toStrictEqual([]);

    const accepted = send(reveal, { type: 'accept', answer: 'La ville de la citadelle' });

    expect(hear(reveal, accepted)).toStrictEqual(['right']);
  });

  it('plays music in the lobby and during the countdown only', () => {
    const run = waitForSteps(question);

    expect([lobby, question, run, waitForSteps(run)].map(game => musicIn(game))).toStrictEqual([
      'lobby',
      'countdown',
      null,
      null,
    ]);
  });
});

describe('the sounds of the reactions', () => {
  const reveal = waitForSteps(answer(question, ['Léa', 'Namur']), 3);
  const now = (reveal.round?.beganAt ?? 0) + 2500;

  const GESTURES = [
    ['dance', 'gesture-dance'],
    ['laugh', 'gesture-laugh'],
    ['clap', 'gesture-clap'],
    ['rage', 'gesture-rage'],
    ['cry', 'gesture-cry'],
    ['wave', 'gesture-wave'],
  ] as const;

  const react = (game: Game, message: PlayMessage, at = now) => send(game, { ...message, now: at });

  it.each(GESTURES)('gives its own sound to the gesture %s', (gesture, cue) => {
    expect(hear(reveal, react(reveal, { type: 'gesture', gesture }), now)).toStrictEqual([cue]);
  });

  it('gives the same pop to every line, also next to a gesture', () => {
    const say = (index: number) =>
      react(reveal, { type: 'line', line: { moment: 'right', index } });

    expect(hear(reveal, say(0), now)).toStrictEqual(['line']);
    expect(hear(reveal, say(5), now)).toStrictEqual(['line']);

    const both = react(say(5), { type: 'gesture', gesture: 'clap' });

    expect(hear(reveal, both, now)).toStrictEqual(['gesture-clap', 'line']);
  });

  it('plays a reaction once, and again when its player starts it over', () => {
    const wave: PlayMessage = { type: 'gesture', gesture: 'wave' };
    const waving = react(reveal, wave);
    const again = react(waving, wave, now + 2400);

    expect(hear(waving, waving, now + 100)).toStrictEqual([]);

    expect(hear(waving, waitForSteps(waving), now + 100)).toStrictEqual(['podium']);

    expect(cuesBetween(tvView(waving, now), tvView(again, now + 2400))).toStrictEqual([
      'gesture-wave',
    ]);
  });
});
