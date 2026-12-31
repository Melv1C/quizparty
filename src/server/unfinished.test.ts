import { describe, expect, it } from 'vite-plus/test';

import { Unfinished } from './unfinished';

const HOME = '192.0.2.1';
const ELSEWHERE = '198.51.100.7';

describe('the answers that an address has not read yet', () => {
  it('are at most so many bytes, until it reads some', () => {
    const unfinished = new Unfinished(100);

    expect([60, 40, 1].map(bytes => unfinished.hold(HOME, bytes))).toStrictEqual([
      true,
      true,
      false,
    ]);

    expect(unfinished.hold(ELSEWHERE, 100)).toBe(true);

    unfinished.giveBack(HOME, 40);

    expect(unfinished.hold(HOME, 41)).toBe(false);
    expect(unfinished.hold(HOME, 40)).toBe(true);
  });

  it('are prepared one at a time, even after one that failed, without a wait for the others', async () => {
    const unfinished = new Unfinished(100);
    const first = Promise.withResolvers<string>();
    const started: string[] = [];

    const prepare = async (address: string, name: string, result: Promise<string>) =>
      unfinished.inTurn(address, async () => {
        started.push(name);

        return result;
      });

    const failed = prepare(HOME, 'first', first.promise);
    const second = prepare(HOME, 'second', Promise.resolve('second'));

    await prepare(ELSEWHERE, 'neighbour', Promise.resolve('neighbour'));

    expect(started).toStrictEqual(['first', 'neighbour']);

    first.reject(new Error('No such file'));

    await expect(failed).rejects.toThrow('No such file');

    await expect(second).resolves.toBe('second');
  });
});
