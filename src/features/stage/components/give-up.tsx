import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

import { watchChoppiness } from '@/features/stage/lib/render/smoothness';

/** Says when the scene stays choppy. */
export function GiveUp({ onTooSlow }: { onTooSlow: () => void }) {
  const isChoppyAfterRef = useRef(watchChoppiness());

  useFrame((_, delta) => {
    if (isChoppyAfterRef.current(delta)) {
      onTooSlow();
    }
  });

  return null;
}
