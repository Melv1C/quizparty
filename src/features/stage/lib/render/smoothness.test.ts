import { describe, expect, it } from 'vite-plus/test';

import {
  FULL_QUALITY,
  isLightest,
  lighterThan,
  watchChoppiness,
  watchSlowness,
} from './smoothness';

const framesUntilDrop = (frames: number[]) => {
  const isSlowAfter = watchSlowness();
  const isChoppyAfter = watchChoppiness();
  let quality = FULL_QUALITY;

  const last = frames.findIndex(seconds => {
    const isDropped = isLightest(quality) && isChoppyAfter(seconds);

    if (isSlowAfter(seconds)) {
      quality = lighterThan(quality);
    }

    return isDropped;
  });

  return last === -1 ? null : last + 1;
};

const drawn = (perSecond: number, seconds: number) =>
  Array.from({ length: perSecond * seconds }, () => 1 / perSecond);

describe('a device too slow for the 3D', () => {
  it('drops the 3D after 7 seconds at 4 frames a second', () => {
    expect(framesUntilDrop(drawn(4, 60))).toBe(28);
  });

  it('keeps the 3D at 20 frames a second, with fewer pixels', () => {
    expect(framesUntilDrop(drawn(20, 600))).toBeNull();
  });

  it('forgives a freeze between smooth frames', () => {
    const isChoppyAfter = watchChoppiness();
    const freezes = Array.from({ length: 20 }, () => [5, ...drawn(60, 2)]).flat();

    expect(freezes.some(seconds => isChoppyAfter(seconds))).toBe(false);
  });
});

describe('a scene that falls behind', () => {
  it('loses its shadows before its pixels', () => {
    const withoutShadows = lighterThan(FULL_QUALITY);

    expect(withoutShadows).toStrictEqual({ ...FULL_QUALITY, hasShadows: false });

    expect(lighterThan(withoutShadows).maxDpr).toBeLessThan(FULL_QUALITY.maxDpr);
  });
});
