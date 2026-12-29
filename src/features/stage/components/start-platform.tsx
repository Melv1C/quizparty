import { START_FALLS_AT } from '@/features/stage/lib/fall/order';
import { START } from '@/features/stage/lib/layout';
import { PAINT } from '@/lib/paint';

import { Platform } from './platform';

export function StartPlatform() {
  return (
    <Platform
      fallsAt={START_FALLS_AT}
      position={[0, START.z]}
      size={START.size}
      colour={PAINT.sun}
    />
  );
}
