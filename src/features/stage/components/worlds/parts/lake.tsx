import type { ComponentProps } from 'react';

import { SURFACE } from '@/features/stage/lib/worlds/surface';

import { Flow } from './flow';
import { Splash } from './splash';

type FlowProps = ComponentProps<typeof Flow>;

const WHOLE_VIEW: FlowProps['size'] = [60, 70];

/** What fills the bottom of a world, and splashes when the wrong platforms land in it. */
export function Lake({
  size = WHOLE_VIEW,
  drop,
  ...flow
}: Omit<FlowProps, 'size'> & {
  size?: FlowProps['size'];
  /** What jumps out of it */
  drop: ComponentProps<typeof Splash>;
}) {
  return (
    <>
      <group position-y={SURFACE} rotation-x={-Math.PI / 2}>
        <Flow size={size} {...flow} />
      </group>
      <Splash {...drop} />
    </>
  );
}
