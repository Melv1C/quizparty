import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

import { watchSlowness } from '@/features/stage/lib/render/smoothness';

/** Says when a slow graphics chip falls behind, so that the scene can be drawn without shadows, then with fewer pixels. */
export function KeepSmooth({ onSlow }: { onSlow: () => void }) {
  const isSlowAfterRef = useRef(watchSlowness());

  useFrame((_, delta) => {
    if (isSlowAfterRef.current(delta)) {
      onSlow();
    }
  });

  return null;
}
