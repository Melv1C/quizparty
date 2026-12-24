import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';

const SLOW_FRAME = 1 / 28;
const PATIENCE = 20;
const WORST_FRAME = 10;
const STEP = 0.75;
const MIN_DPR = 0.5;

/** Draws the scene with fewer pixels when a slow graphics chip falls behind. The text of the page stays sharp. */
export function KeepSmooth() {
  const setDpr = useThree(state => state.setDpr);
  const slownessRef = useRef(0);

  useFrame(({ viewport }, delta) => {
    const slowness = delta > SLOW_FRAME ? Math.min(WORST_FRAME, delta / SLOW_FRAME) : -1;

    slownessRef.current = Math.max(0, slownessRef.current + slowness);

    if (slownessRef.current > PATIENCE && viewport.dpr > MIN_DPR) {
      slownessRef.current = 0;

      setDpr(Math.max(MIN_DPR, viewport.dpr * STEP));
    }
  });

  return null;
}
