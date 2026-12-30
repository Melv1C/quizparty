import { MAX_CONNECTIONS } from '@/features/game/lib/socket/fair-share';
import { MAX_SCREEN_SILENCE } from '@/features/game/lib/socket/heartbeat';

import type { Connection } from './room';

/** The connections that are open, no more than its fair share for each address. */
export class Connections {
  readonly #addresses = new Map<string, string>();
  readonly #silences = new Map<string, NodeJS.Timeout>();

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

  /** Call `onSilent` unless the connection is heard again in time. */
  public hear({ id }: Connection, onSilent: () => void) {
    clearTimeout(this.#silences.get(id));

    this.#silences.set(id, setTimeout(onSilent, MAX_SCREEN_SILENCE).unref());
  }

  public delete(id: string) {
    clearTimeout(this.#silences.get(id));

    this.#silences.delete(id);

    this.#addresses.delete(id);
  }
}
