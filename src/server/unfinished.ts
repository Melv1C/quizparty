/** The answers that each address has not read to the end yet, no more than `max` bytes in all. */
export class Unfinished {
  readonly #held = new Map<string, number>();
  readonly #turns = new Map<string, Promise<unknown>>();
  readonly #max: number;

  public constructor(max: number) {
    this.#max = max;
  }

  /** Whether the address could hold this much more. Give it back once it is sent. */
  public hold(address: string, bytes: number) {
    const held = (this.#held.get(address) ?? 0) + bytes;

    if (held > this.#max) {
      return false;
    }

    this.#held.set(address, held);

    return true;
  }

  public giveBack(address: string, bytes: number) {
    const left = (this.#held.get(address) ?? 0) - bytes;

    if (left > 0) {
      this.#held.set(address, left);
    } else {
      this.#held.delete(address);
    }
  }

  /** Run `task` once the earlier ones of this address are over. */
  public async inTurn<Result>(address: string, task: () => Promise<Result>) {
    const previous = this.#turns.get(address);

    const start = async () => {
      await Promise.allSettled([previous]);

      return task();
    };

    const turn = start();

    this.#turns.set(address, turn);

    try {
      return await turn;
    } finally {
      if (this.#turns.get(address) === turn) {
        this.#turns.delete(address);
      }
    }
  }
}
