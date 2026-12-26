import type { TvPlayer } from '@/features/game/lib/round-view';

const MAX_BUBBLES = 2;

const GAP = 8;

const TAIL_FOR_HEIGHT = 0.45;
const CORNER_FOR_HEIGHT = 0.6;
const SAME_ROW = 0.7;

interface Speaker {
  /** Over the head of who speaks, in pixels from the top left of the screen */
  x: number;
  y: number;
  /** The same place in the scene, where those at the back or on a block look higher */
  world: { y: number; z: number };
  /** Of the bubble */
  width: number;
  height: number;
}

interface Screen {
  left: number;
  right: number;
  height: number;
}

/** What to call the place where the bubble of a character comes from, in the scene. */
export const mouthOf = (name: string) => `mouth of ${name}`;

/** Who has a bubble: the last ones to speak, the newest at the end. */
export const speakersOf = (players: TvPlayer[]) =>
  players
    .flatMap(({ name, look, line }) =>
      line === null ? [] : [{ name, colour: look.colour, ...line }],
    )
    .toSorted((a, b) => a.beganAt - b.beganAt)
    .slice(-MAX_BUBBLES);

const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));

const placeAlone = ({ x, y, world, width, height }: Speaker, screen: Screen) => {
  const corner = height * CORNER_FOR_HEIGHT;

  const tail = {
    x: clamp(x, screen.left + GAP + corner, screen.right - GAP - corner),
    y: clamp(y, 0, screen.height - GAP),
  };

  const middle = (screen.left + screen.right) / 2;
  const lean = (middle - tail.x) / (screen.right - middle);

  const left = clamp(
    tail.x - width / 2 + lean * (width / 2 - corner),
    screen.left + GAP,
    screen.right - GAP - width,
  );

  return {
    lowness: world.z * 0.6 - world.y,
    width,
    height,
    left,
    top: Math.max(GAP, tail.y - height * (1 + TAIL_FOR_HEIGHT)),
    tail,
    isAway: x < screen.left || x > screen.right || y < 0 || y > screen.height,
  };
};

/** Where the bubbles go: on the screen, leaning towards its middle. Of two close ones, the one of who looks higher in the scene is higher. The tail of one that `isAway` only shows the side where its speaker is. */
export const placeBubbles = (speakers: Speaker[], screen: Screen) => {
  const places = speakers.map(speaker => placeAlone(speaker, screen));

  const [back, front] = places.toSorted((a, b) =>
    Math.abs(a.lowness - b.lowness) < SAME_ROW ? 0 : a.lowness - b.lowness,
  );

  if (
    back === undefined ||
    front === undefined ||
    back.left > front.left + front.width + GAP ||
    front.left > back.left + back.width + GAP ||
    back.top > front.top + front.height + GAP
  ) {
    return places;
  }

  back.top = Math.max(GAP, Math.min(back.top, front.top - 2 * GAP - back.height));

  front.top = Math.max(front.top, back.top + back.height + 2 * GAP);

  return places;
};
