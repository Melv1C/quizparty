import { useFrame } from '@react-three/fiber';
import { useRef, type RefObject } from 'react';
import { MathUtils, Vector3 } from 'three';

import { mouthOf, placeBubbles, type speakersOf } from '@/features/stage/lib/reactions/bubbles';
import type { Frame } from '@/features/stage/lib/sets/set';

const GLIDE = 8;

/** Keeps each bubble over the character that speaks, on the page around the scene. */
export function BubbleMove({
  speakers,
  bubblesRef,
  frame,
}: {
  speakers: ReturnType<typeof speakersOf>;
  bubblesRef: RefObject<HTMLDivElement | null>;
  /** On the TV, whose ranking covers the left of the scene */
  frame: Frame | null;
}) {
  const placesRef = useRef(new Map<number, Vector3>());

  useFrame(({ scene, camera, size }, delta) => {
    const known = placesRef.current;

    placesRef.current = new Map();

    const bubbles = speakers.flatMap(({ name, beganAt }, index) => {
      const element = bubblesRef.current?.children[index];
      const mouth = scene.getObjectByName(mouthOf(name));

      if (!(element instanceof HTMLElement) || mouth === undefined) {
        return [];
      }

      const place = mouth.getWorldPosition(new Vector3());
      const world = { y: place.y, z: place.z };

      place.project(camera);

      place.set(((1 + place.x) * size.width) / 2, ((1 - place.y) * size.height) / 2, 0);

      const before = known.get(beganAt) ?? place;

      place.x = MathUtils.damp(before.x, place.x, GLIDE, delta);

      place.y = MathUtils.damp(before.y, place.y, GLIDE, delta);

      placesRef.current.set(beganAt, place);

      return [{ element, x: place.x, y: place.y, world }];
    });

    const places = placeBubbles(
      bubbles.map(({ element, x, y, world }) => ({
        x,
        y,
        world,
        width: element.offsetWidth,
        height: element.offsetHeight,
      })),
      {
        left: ((1 + (frame?.space.left ?? -1)) * size.width) / 2,
        right: size.width,
        height: size.height,
      },
    );

    for (const [index, { element }] of bubbles.entries()) {
      const place = places[index];
      const [name, stem] = [element.querySelector('span'), element.querySelector('svg')];

      if (place !== undefined && name !== null && stem !== null) {
        const { left, top, tail, isAway, lowness } = place;

        name.hidden = !isAway;

        stem.style.left = `${tail.x - left}px`;
        stem.style.height = `${Math.max(0, tail.y - top - element.offsetHeight)}px`;

        element.style.transform = `translate(${left}px, ${top}px)`;
        element.style.zIndex = String(Math.round(lowness) + 100);
        element.style.visibility = 'visible';
      }
    }
  });

  return null;
}
