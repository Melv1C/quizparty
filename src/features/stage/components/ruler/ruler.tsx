import { useFrame } from '@react-three/fiber';
import { use, useRef, type ReactNode } from 'react';
import type { Group } from 'three';

import { toldAt } from '@/features/game/lib/fall/times';
import { Label } from '@/features/stage/components/label';
import { AMBIENCES, WorldContext } from '@/features/stage/lib/ambience';
import { BLOCKS, type Cut, type Piece } from '@/features/stage/lib/fall/break-ruler';
import { shiverOf, trembleOf } from '@/features/stage/lib/fall/shake';
import { hingeOf, THICKNESS, tiltOf } from '@/features/stage/lib/fall/slide';
import { barOf } from '@/features/stage/lib/geometry';
import { PIT } from '@/features/stage/lib/layout';
import { fallOf, type Part } from '@/features/stage/lib/motion';
import { RULER, type layRuler } from '@/features/stage/lib/ruler';
import { useStepClock } from '@/features/stage/lib/use-step-clock';
import { PAINT } from '@/lib/paint';

type Marks = ReturnType<typeof layRuler>['marks'];

const INLAY = 0.35;
const FOOT = { height: PIT.depth - THICKNESS, inset: 0.07 };
const HOLD_SECONDS = 0.6;
const SINK_SECONDS = 0.45;
const TOLD_AT = toldAt({ type: 'number' });

/** The giant ruler of a closest-number question. Its cuts only show once a piece falls. */
export function Ruler({
  step,
  marks,
  safe,
  pieces,
  isTold,
}: {
  step: Part['step'];
  marks: Marks;
  /** What stays, and lights up once everyone knows the right answer */
  safe: Cut[];
  pieces: Piece[];
  isTold: boolean;
}) {
  return (
    <>
      {safe.map(cut => (
        <Moving
          key={cut.from}
          step={step}
          pivot={[0, 0]}
          moveAt={seconds => ({ x: seconds < TOLD_AT ? shiverOf(seconds) : 0 })}
        >
          <Top cut={cut} marks={marks} isRight={isTold} />
          <Foot cut={cut} />
        </Moving>
      ))}
      {pieces.map(piece => (
        <FallingPiece key={piece.from} step={step} piece={piece} marks={marks} />
      ))}
    </>
  );
}

function FallingPiece({ step, piece, marks }: { step: Part['step']; piece: Piece; marks: Marks }) {
  const { side, fallsAt } = piece;
  const hinge = hingeOf(piece);

  return (
    <>
      <Moving
        step={step}
        pivot={[hinge, -THICKNESS]}
        moveAt={seconds => ({
          x: seconds < fallsAt ? shiverOf(seconds) : 0,
          y: -fallOf(seconds - fallsAt, HOLD_SECONDS),
          turn: -side * tiltOf(seconds - fallsAt),
          isGone: seconds > fallsAt + HOLD_SECONDS + SINK_SECONDS,
        })}
      >
        <group position={[-hinge, THICKNESS, 0]}>
          <Top cut={piece} marks={marks} />
        </group>
      </Moving>
      <Moving
        step={step}
        pivot={[0, 0]}
        moveAt={seconds => ({
          x: seconds < fallsAt ? shiverOf(seconds) : 0,
          y: -1.6 * fallOf(seconds - fallsAt),
        })}
      >
        <Foot cut={piece} />
      </Moving>
    </>
  );
}

function Moving({
  step,
  pivot: [x, y],
  moveAt,
  children,
}: {
  step: Part['step'];
  pivot: [x: number, y: number];
  moveAt: (seconds: number) => { x: number; y?: number; turn?: number; isGone?: boolean };
  children: ReactNode;
}) {
  const groupRef = useRef<Group>(null);
  const secondsAt = useStepClock(step);

  useFrame(({ clock }) => {
    const seconds = secondsAt(clock.elapsedTime);

    if (groupRef.current === null) {
      return;
    }

    if (step !== 'reveal') {
      groupRef.current.position.x = x + (step === 'run' ? trembleOf(seconds) : 0);

      return;
    }

    const { x: aside, y: above = 0, turn = 0, isGone = false } = moveAt(seconds);

    groupRef.current.position.set(x + aside, y + above, RULER.z);

    groupRef.current.rotation.z = turn;

    groupRef.current.visible = !isGone;
  });

  return (
    <group ref={groupRef} position={[x, y, RULER.z]}>
      {children}
    </group>
  );
}

const insideBlock = ({ from, to }: Cut, insetOf: (block: Cut) => number) => {
  const middle = (from + to) / 2;
  const block = BLOCKS.find(other => middle > other.from && middle < other.to) ?? { from, to };
  const inset = insetOf(block);
  const [start, end] = [Math.max(from, block.from + inset), Math.min(to, block.to - inset)];

  return { x: (start + end) / 2, width: end - start };
};

function Top({ cut, marks, isRight = false }: { cut: Cut; marks: Marks; isRight?: boolean }) {
  const { from, to } = cut;
  const x = (from + to) / 2;
  const inlay = insideBlock(cut, () => INLAY);
  const paint = Math.abs(x) > RULER.scaleWidth / 2 ? PAINT.coral : PAINT.sun;

  return (
    <>
      <mesh
        castShadow
        receiveShadow
        position={[x, -THICKNESS / 2 - 0.02, 0]}
        geometry={barOf([to - from, THICKNESS, RULER.depth])}
      >
        <meshLambertMaterial color={isRight ? PAINT.leaf : paint} />
      </mesh>
      <mesh
        receiveShadow
        position={[inlay.x, -0.1, 0]}
        geometry={barOf([inlay.width, 0.2, RULER.depth - 2 * INLAY], 0.09)}
      >
        <meshLambertMaterial color={PAINT.cream} />
      </mesh>
      {marks
        .filter(mark => mark.x >= from && mark.x < to)
        .map(mark => (
          <Mark key={mark.x} mark={mark} />
        ))}
    </>
  );
}

function Mark({ mark: { x, label } }: { mark: Marks[number] }) {
  const length = label === null ? 0.7 : 1.4;

  return (
    <group position={[x, 0, RULER.depth / 2]}>
      <mesh position-z={-length / 2}>
        <boxGeometry args={[0.1, 0.06, length]} />
        <meshLambertMaterial color={PAINT.ink} />
      </mesh>
      {label !== null && <Label text={label} width={4} height={-0.9} />}
    </group>
  );
}

function Foot({ cut }: { cut: Cut }) {
  const { tower } = AMBIENCES[use(WorldContext)];
  const { x, width } = insideBlock(cut, ({ from, to }) => (to - from) * FOOT.inset);

  return (
    <mesh
      receiveShadow
      position={[x, -THICKNESS - FOOT.height / 2, 0]}
      geometry={barOf([width, FOOT.height, RULER.depth * 0.86])}
    >
      <meshLambertMaterial color={tower} />
    </mesh>
  );
}
