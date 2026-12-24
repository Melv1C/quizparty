import type { Part } from '@/features/stage/lib/motion';
import { RULER, type layRuler } from '@/features/stage/lib/ruler';
import { PAINT } from '@/lib/paint';

import { Label } from './label';
import { Platform } from './platform';

const LABEL_DEPTH = RULER.depth / 2;

/** The giant ruler of a closest-number question. The right number lights up on it. */
export function Ruler({
  step,
  ruler: { xOf, marks },
  right,
}: {
  step: Part['step'];
  ruler: ReturnType<typeof layRuler>;
  right: { number: number; text: string } | null;
}) {
  return (
    <>
      {[-RULER.endX, 0, RULER.endX].map(x => (
        <Platform
          key={x}
          step={step}
          isSafe
          position={[x, RULER.z]}
          size={[x === 0 ? RULER.scaleWidth : RULER.endWidth, RULER.depth]}
          colour={x === 0 ? PAINT.sun : PAINT.coral}
        />
      ))}
      <group position-z={RULER.z}>
        {marks.map(({ x, label }) => {
          const length = label === null ? 0.7 : 1.4;

          return (
            <group key={x} position={[x, 0, LABEL_DEPTH]}>
              <mesh position-z={-length / 2}>
                <boxGeometry args={[0.1, 0.06, length]} />
                <meshLambertMaterial color={PAINT.ink} />
              </mesh>
              {label !== null && <Label text={label} width={4} height={-0.9} />}
            </group>
          );
        })}
        {right !== null && (
          <group position-x={xOf(right.number)}>
            <mesh>
              <boxGeometry args={[0.5, 0.16, RULER.depth]} />
              <meshLambertMaterial color={PAINT.leaf} emissive={PAINT.leaf} />
            </mesh>
            <group position-z={LABEL_DEPTH}>
              <Label text={right.text} width={9} height={-2.6} />
            </group>
          </group>
        )}
      </group>
    </>
  );
}
