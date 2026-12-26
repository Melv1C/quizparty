// PROTOTYPE, throwaway. The reactions of the players, in the memory of one screen.
import type { Object3D } from 'three';

export type Gesture = 'clap' | 'cry' | 'dance' | 'laugh' | 'tease' | 'rage' | 'wave';

/** Those of the first variants */
export type EarlyGesture = Exclude<Gesture, 'cry' | 'wave'>;
export type Ammo = 'tomato' | 'pie' | 'heart';

export type Reaction = { from: string } &
  /** `text`: what it says with the gesture */
  (
    | { kind: 'gesture'; gesture: Gesture; text?: string }
    | { kind: 'throw'; to: string; ammo: Ammo }
    | { kind: 'say'; text: string }
  );

export const GESTURE_SECONDS = 2.4;
export const FLIGHT_SECONDS = 0.75;
/** The time to arm the throw */
export const WIND_UP_SECONDS = 0.22;
const MAX_BUBBLES = 2;
const SAY_SECONDS = 2.8;
const SPLAT_SECONDS = 7;
const HEART_SECONDS = 1.6;

export interface Hit {
  id: number;
  ammo: Ammo;
  at: number;
}

export interface Effects {
  gesture: { gesture: Gesture; at: number } | null;
  /** `level`: how many bubbles it has to clear */
  said: { id: number; text: string; at: number; level: number } | null;
  threwAt: number | null;
  hits: Hit[];
}

export interface Flight {
  id: number;
  from: string;
  to: string;
  ammo: Ammo;
  at: number;
}

const NONE: Effects = { gesture: null, said: null, threwAt: null, hits: [] };

let effects = new Map<string, Effects>();
let flights: Flight[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

/** Where each character is, so that things can fly between them. */
export const bodies = new Map<string, Object3D>();

export const nowSeconds = () => performance.now() / 1000;

export const subscribe = (listener: () => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

const changed = () => {
  for (const listener of listeners) {
    listener();
  }
};

export const effectsOf = (name: string) => effects.get(name) ?? NONE;

export const allFlights = () => flights;

const change = (name: string, next: (current: Effects) => Effects) => {
  effects = new Map(effects).set(name, next(effectsOf(name)));

  changed();
};

const after = (seconds: number, run: () => void) => {
  setTimeout(run, seconds * 1000);
};

const land = ({ id, to, ammo }: Flight) => {
  flights = flights.filter(other => other.id !== id);

  change(to, current => ({
    ...current,
    hits: [...current.hits.slice(-3), { id, ammo, at: nowSeconds() }],
  }));

  after(ammo === 'heart' ? HEART_SECONDS : SPLAT_SECONDS, () => {
    change(to, current => ({ ...current, hits: current.hits.filter(hit => hit.id !== id) }));
  });
};

const CLOSE = 5;

/** How high on the screen a character is, roughly: at the back is higher. */
const heightOf = (name: string) => {
  const at = bodies.get(name)?.position;

  return at === undefined ? 0 : at.y - at.z * 0.6;
};

const areClose = (name: string, other: string) =>
  Math.abs((bodies.get(name)?.position.x ?? 0) - (bodies.get(other)?.position.x ?? 0)) < CLOSE;

/** Two bubbles at most: a third one takes the place of the oldest. */
const say = (from: string, text: string) => {
  const id = nextId++;

  const others = [...effects.entries()]
    .flatMap(([name, { said }]) => (said === null || name === from ? [] : [{ name, ...said }]))
    .toSorted((a, b) => a.at - b.at);

  while (others.length >= MAX_BUBBLES) {
    const oldest = others.shift();

    if (oldest !== undefined) {
      change(oldest.name, current => ({ ...current, said: null }));
    }
  }

  const [other] = others;
  const isClose = other !== undefined && areClose(from, other.name);
  const isHigher = isClose && heightOf(from) >= heightOf(other.name) - 0.5;
  const level = isHigher ? 1 : 0;

  if (isClose) {
    change(other.name, current => ({
      ...current,
      said: current.said === null ? null : { ...current.said, level: isHigher ? 0 : 1 },
    }));
  }

  change(from, current => ({ ...current, said: { id, text, at: nowSeconds(), level } }));

  after(SAY_SECONDS, () => {
    change(from, current => (current.said?.id === id ? { ...current, said: null } : current));
  });
};

export const react = (reaction: Reaction) => {
  const id = nextId++;
  const at = nowSeconds();

  if (reaction.kind === 'gesture') {
    change(reaction.from, current => ({ ...current, gesture: { gesture: reaction.gesture, at } }));

    if (reaction.text !== undefined) {
      say(reaction.from, reaction.text);
    }

    after(GESTURE_SECONDS, () => {
      change(reaction.from, current =>
        current.gesture?.at === at ? { ...current, gesture: null } : current,
      );
    });
  } else if (reaction.kind === 'say') {
    say(reaction.from, reaction.text);
  } else {
    const flight = {
      id,
      from: reaction.from,
      to: reaction.to,
      ammo: reaction.ammo,
      at: at + WIND_UP_SECONDS,
    };

    change(reaction.from, current => ({ ...current, threwAt: at }));

    flights = [...flights, flight];

    changed();

    after(WIND_UP_SECONDS + FLIGHT_SECONDS, () => {
      land(flight);
    });
  }
};

export const clearReactions = () => {
  effects = new Map();
  flights = [];

  changed();
};
