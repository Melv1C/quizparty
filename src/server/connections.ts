import { MAX_CONNECTIONS } from '@/features/game/lib/socket/fair-share';
import { MAX_SCREEN_SILENCE } from '@/features/game/lib/socket/heartbeat';

import type { Connection } from './room';

const MAX_MESSAGES = 100;
const MESSAGES_PERIOD = 10_000;

/** The connections that are open, no more than its fair share for each address, and what each one sends. */
export class Connections {
  readonly #addresses = new Map<string, string>();
  readonly #silences = new Map<string, NodeJS.Timeout>();
  readonly #heardAt = new Map<string, number[]>();

  /** Whether there was room for one more from this address. */
  public add({ id, address }: Connection) {
    const others = [...this.#addresses.values()].filter(other => other === address);

    if (others.length >= MAX_CONNECTIONS) {
      return false;
    }

    this.#addresses.set(id, address);

    return true;
  }

  public has({ id }: Connection) {
    return this.#addresses.has(id);
  }

  /** Whether to listen to the connection. Call `onEnd` if it says too much, or is not heard again in time. */
  public hear({ id }: Connection, onEnd: () => void) {
    const now = Date.now();
    const recent = (this.#heardAt.get(id) ?? []).filter(time => time > now - MESSAGES_PERIOD);

    if (recent.length >= MAX_MESSAGES) {
      onEnd();

      return false;
    }

    this.#heardAt.set(id, [...recent, now]);

    clearTimeout(this.#silences.get(id));

    this.#silences.set(id, setTimeout(onEnd, MAX_SCREEN_SILENCE).unref());

    return true;
  }

  public delete(id: string) {
    clearTimeout(this.#silences.get(id));

    this.#silences.delete(id);

    this.#heardAt.delete(id);

    this.#addresses.delete(id);
  }
}
