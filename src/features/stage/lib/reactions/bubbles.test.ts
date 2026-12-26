import { describe, expect, it } from 'vite-plus/test';

import { playerWith } from '@/features/game/lib/test-round';

import { placeBubbles, speakersOf } from './bubbles';

const SCREEN = { left: 0, right: 1920, height: 1080 };
const SIZE = { width: 300, height: 70 };

const ORIGIN = { y: 0, z: 0 };

const at = (x: number, y: number, world = ORIGIN) => ({ ...SIZE, x, y, world });

const saying = (name: string, beganAt: number | null) => ({
  ...playerWith(null),
  name,
  line:
    beganAt === null
      ? null
      : { line: { moment: 'ranking' as const, index: 0 }, beganAt, timeLeft: 100 },
});

const placeOne = (...speaker: Parameters<typeof at>) => placeBubbles([at(...speaker)], SCREEN)[0];

describe(speakersOf, () => {
  it('are the last two who spoke', () => {
    const players = [saying('Léa', 30), saying('Tom', 10), saying('Zoé', null), saying('Max', 20)];

    expect(speakersOf(players).map(({ name }) => name)).toStrictEqual(['Max', 'Léa']);
  });
});

describe(placeBubbles, () => {
  it.each([
    ['in the middle', 960, 500],
    ['at the left edge', 20, 500],
    ['at the right edge', 1900, 500],
    ['at the top', 960, 10],
    ['out on the left', -400, 500],
    ['out on the right', 2500, 500],
    ['out at the bottom', 960, 1500],
  ])('stays on the screen, with its tail under it: %s', (_, x, y) => {
    const { left, top, tail } = placeOne(x, y);

    expect(left).toBeGreaterThanOrEqual(SCREEN.left);
    expect(left + SIZE.width).toBeLessThanOrEqual(SCREEN.right);
    expect(top).toBeGreaterThanOrEqual(0);
    expect(Math.abs(tail.x - left - SIZE.width / 2)).toBeLessThan(SIZE.width / 2);
    expect(tail.y).toBeLessThanOrEqual(SCREEN.height);
  });

  it('leans towards the middle of the screen, over its speaker', () => {
    const [onLeft, onRight] = [placeOne(300, 500), placeOne(1620, 500)];

    expect(onLeft.tail).toStrictEqual({ x: 300, y: 500 });
    expect(onLeft.left + SIZE.width / 2).toBeGreaterThan(300);
    expect(onRight.left + SIZE.width / 2).toBeLessThan(1620);
  });

  it('says who speaks when they are out of the picture', () => {
    expect(placeOne(960, 500).isAway).toBe(false);
    expect(placeOne(-50, 500).isAway).toBe(true);
    expect(placeOne(960, 1200).isAway).toBe(true);
  });

  it.each([
    ['behind', { y: 3, z: -6 }, { y: 3, z: -3.5 }],
    ['on a block, and the other one floats', { y: 3, z: -3.5 }, { y: -3, z: -3.5 }],
    ['on a higher step of the podium', { y: 7, z: -4.6 }, { y: 5.4, z: -4.6 }],
  ])('goes above another one close to it when its speaker is %s', (_, high, low) => {
    const [back, front] = [at(960, 480, high), at(1000, 500, low)];

    for (const speakers of [
      [back, front],
      [front, back],
    ]) {
      const places = placeBubbles(speakers, SCREEN);
      const [higher, lower] = [places[speakers.indexOf(back)], places[speakers.indexOf(front)]];

      expect(higher.top + SIZE.height).toBeLessThan(lower.top);
      expect(lower.tail.y).toBe(500);
    }
  });

  it('makes room for the other one at the top of the screen', () => {
    const [higher, lower] = placeBubbles([at(960, 60, { y: 3, z: -6 }), at(1000, 80)], SCREEN);

    expect(higher.top).toBeGreaterThanOrEqual(0);
    expect(higher.top + SIZE.height).toBeLessThan(lower.top);
  });

  it('stays low when the other one is far', () => {
    const [left, right] = placeBubbles([at(300, 500, { y: 3, z: -6 }), at(1600, 500)], SCREEN);

    expect(left.top).toBe(right.top);
  });
});
