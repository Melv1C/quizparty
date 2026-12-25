import type { Part } from '@/features/stage/lib/motion';
import { PAINT } from '@/lib/paint';

import { Platform } from './platform';

/** Where the characters wait before they run. */
export function StartPlatform({ step }: { step: Part['step'] }) {
  return (
    <Platform step={step} isSafe={false} position={[0, 3.9]} size={[14, 6]} colour={PAINT.sun} />
  );
}
