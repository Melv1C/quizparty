import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

const SLOW_FRAME = 1 / 28;
const PATIENCE = 20;
const WORST_FRAME = 10;

/** Says when a slow graphics chip falls behind, so that the scene can be drawn without shadows, then with fewer pixels. */
export function KeepSmooth({ onSlow }: { onSlow: () => void }) {
  const slownessRef = useRef(0);

  useFrame((_, delta) => {
    const slowness = delta > SLOW_FRAME ? Math.min(WORST_FRAME, delta / SLOW_FRAME) : -1;

    slownessRef.current = Math.max(0, slownessRef.current + slowness);

    if (slownessRef.current > PATIENCE) {
      slownessRef.current = 0;

      onSlow();
    }
  });

  return null;
}
