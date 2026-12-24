import type { Part } from '@/features/stage/lib/motion';
import { RULER, type layRuler } from '@/features/stage/lib/ruler';

import { Label } from './label';
import { Platform } from './platform';

const WOOD = '#ffd23f';
const INK = '#1c1a2e';
const LIGHT = '#1fd673';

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
          colour={WOOD}
        />
      ))}
      <group position-z={RULER.z}>
        {marks.map(({ x, label }) => {
          const length = label === null ? 0.7 : 1.4;

          return (
            <group key={x} position={[x, 0, LABEL_DEPTH]}>
              <mesh position-z={-length / 2}>
                <boxGeometry args={[0.1, 0.06, length]} />
                <meshStandardMaterial color={INK} />
              </mesh>
              {label !== null && <Label text={label} width={3} height={-0.7} />}
            </group>
          );
        })}
        {right !== null && (
          <group position-x={xOf(right.number)}>
            <mesh>
              <boxGeometry args={[0.5, 0.16, RULER.depth]} />
              <meshStandardMaterial color={LIGHT} emissive={LIGHT} />
            </mesh>
            <group position-z={-LABEL_DEPTH}>
              <mesh position-y={2}>
                <boxGeometry args={[0.3, 4, 0.3]} />
                <meshStandardMaterial color={LIGHT} emissive={LIGHT} />
              </mesh>
              <Label text={right.text} width={6} height={4.4} />
            </group>
          </group>
        )}
      </group>
    </>
  );
}
