import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

const CHOPPY_FRAME = 1 / 15;
const LONGEST_FRAME = 0.5;
const PATIENCE = 3;

/** Says when the scene stays choppy: choppy frames add their seconds, smooth ones take theirs back. A single freeze counts little. */
export function GiveUp({ onTooSlow }: { onTooSlow: () => void }) {
  const choppySecondsRef = useRef(0);

  useFrame((_, delta) => {
    const seconds = Math.min(LONGEST_FRAME, delta);

    choppySecondsRef.current = Math.max(
      0,
      choppySecondsRef.current + (delta > CHOPPY_FRAME ? seconds : -seconds),
    );

    if (choppySecondsRef.current > PATIENCE) {
      choppySecondsRef.current = 0;

      onTooSlow();
    }
  });

  return null;
}
