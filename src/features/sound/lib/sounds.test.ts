import { existsSync } from 'node:fs';

import { describe, expect, it } from 'vite-plus/test';

import { CUES, MUSICS } from './sounds';

describe('the files of the sounds', () => {
  it('are all there, since a missing one would only be silent', () => {
    const missing = [...CUES, ...MUSICS].filter(sound => !existsSync(`public/sounds/${sound}.mp3`));

    expect(missing).toStrictEqual([]);
  });
});
