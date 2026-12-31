const TRIES_PERIOD = 10 * 60 * 1000;

/** The players that an address adds to games. */
export const JOINS = { max: 60, period: TRIES_PERIOD };

/** The codes without a game that an address tries. */
export const UNKNOWN_CODES = { max: 30, period: TRIES_PERIOD };

/** The connections that an address opens. */
export const NEW_CONNECTIONS = { max: 100, period: 60 * 1000 };

/** The messages that an address sends, all its connections together. */
export const MESSAGES = { max: 1000, period: 10 * 1000 };

/** The HTTP requests that an address makes, static files included. */
export const REQUESTS = { max: 1000, period: 10 * 1000 };

/** How often each address may do something: `max` times in any `period` milliseconds. */
export class Allowance {
  readonly #used = new Map<string, number>();
  readonly #max: number;
  readonly #period: number;

  public constructor({ max, period }: { max: number; period: number }) {
    this.#max = max;
    this.#period = period;
  }

  public isSpent(address: string) {
    return (this.#used.get(address) ?? 0) >= this.#max;
  }

  /** Whether the address could do it once more. A refusal does not count, so it never makes the wait longer. */
  public spend(address: string) {
    if (this.isSpent(address)) {
      return false;
    }

    this.#used.set(address, (this.#used.get(address) ?? 0) + 1);

    setTimeout(() => {
      this.#giveBack(address);
    }, this.#period).unref();

    return true;
  }

  #giveBack(address: string) {
    const left = (this.#used.get(address) ?? 0) - 1;

    if (left > 0) {
      this.#used.set(address, left);
    } else {
      this.#used.delete(address);
    }
  }
}
