import { MAX_CONNECTIONS } from '@/features/game/lib/socket/fair-share';
import { MAX_SCREEN_SILENCE } from '@/features/game/lib/socket/heartbeat';

import { Allowance, MESSAGES, NEW_CONNECTIONS } from './allowance';
import type { Connection } from './room';

const MAX_MESSAGES = 100;
const MESSAGES_PERIOD = 10_000;

/** The connections that are open, no more than its fair share for each address, and what each one sends. */
export class Connections {
  readonly #opened = new Allowance(NEW_CONNECTIONS);
  readonly #messages = new Allowance(MESSAGES);
  readonly #addresses = new Map<string, string>();
  readonly #silences = new Map<string, NodeJS.Timeout>();
  readonly #heardAt = new Map<string, number[]>();
  readonly #onEnd: (connection: Connection) => void;

  /** Calls `onEnd` for a connection that says too much, or is not heard in time. */
  public constructor(onEnd: (connection: Connection) => void) {
    this.#onEnd = onEnd;
  }

  /** Add a connection, or tell it why its address can have no other and close it. */
  public add(connection: Connection) {
    const reason = this.#refusalOf(connection);

    if (reason === null) {
      this.#addresses.set(connection.id, connection.address);

      this.#waitFor(connection);
    } else {
      connection.send({ type: 'turned-away', reason });

      connection.close();
    }
  }

  public has({ id }: Connection) {
    return this.#addresses.has(id);
  }

  /** Whether to listen to the connection. */
  public hear(connection: Connection) {
    const { id, address } = connection;
    const now = Date.now();
    const recent = (this.#heardAt.get(id) ?? []).filter(time => time > now - MESSAGES_PERIOD);

    if (recent.length >= MAX_MESSAGES || !this.#messages.spend(address)) {
      this.#onEnd(connection);

      return false;
    }

    this.#heardAt.set(id, [...recent, now]);

    this.#waitFor(connection);

    return true;
  }

  public delete(id: string) {
    clearTimeout(this.#silences.get(id));

    this.#silences.delete(id);

    this.#heardAt.delete(id);

    this.#addresses.delete(id);
  }

  #waitFor(connection: Connection) {
    clearTimeout(this.#silences.get(connection.id));

    const silence = setTimeout(() => {
      this.#onEnd(connection);
    }, MAX_SCREEN_SILENCE);

    this.#silences.set(connection.id, silence.unref());
  }

  #refusalOf({ address }: Connection) {
    const others = [...this.#addresses.values()].filter(other => other === address);

    if (others.length >= MAX_CONNECTIONS) {
      return 'too-many-connections';
    }

    return this.#opened.spend(address) ? null : 'too-many-attempts';
  }
}
