import { useFrame } from '@react-three/fiber';
import { use, useRef, type ReactNode } from 'react';
import type { Group } from 'three';

import { PIECES_TOLD_AT } from '@/features/game/lib/steps/falls';
import { Foam } from '@/features/stage/components/ground/foam';
import { Label } from '@/features/stage/components/label';
import { pullAway, type Hole } from '@/features/stage/lib/fall/hole';
import { fallOf, RISE_DELAY } from '@/features/stage/lib/fall/plunge';
import { quakeOf } from '@/features/stage/lib/fall/shake';
import { barOf } from '@/features/stage/lib/geometry';
import { PIT, SLAB } from '@/features/stage/lib/platforms';
import { BLOCKS, type Cut, type Piece } from '@/features/stage/lib/ruler/break-ruler';
import { RULER, type layRuler } from '@/features/stage/lib/ruler/ruler';
import { hingeOf, tiltOf } from '@/features/stage/lib/ruler/slide';
import { SetContext } from '@/features/stage/lib/set-context';
import { useFallClock, useStepClock } from '@/features/stage/lib/use-clock';
import { AmbienceContext } from '@/features/stage/lib/worlds/ambience';
import { PAINT } from '@/lib/paint';

type Marks = ReturnType<typeof layRuler>['marks'];

const { thickness: THICKNESS, inlay: INLAY } = SLAB;
const FOOT = { height: PIT.depth - THICKNESS, inset: 0.07, depth: SLAB.tower };
const HOLD_SECONDS = 0.6;
const SINK_SECONDS = 0.45;

export function Ruler({
  marks,
  safe,
  pieces,
  isTold,
}: {
  marks: Marks;
  /** What stays, and lights up once everyone knows the right answer */
  safe: Cut[];
  pieces: Piece[];
  isTold: boolean;
}) {
  return (
    <>
      {safe.map(cut => (
        <Moving key={cut.from} pivot={[0, 0]} fallsAt={null}>
          <Top cut={cut} marks={marks} isRight={isTold} />
          <Foot cut={cut} />
        </Moving>
      ))}
      {pieces.map(piece => (
        <FallingPiece key={piece.from} piece={piece} marks={marks} />
      ))}
      <RulerFoam safe={safe} pieces={pieces} isTold={isTold} />
    </>
  );
}

function FallingPiece({ piece, marks }: { piece: Piece; marks: Marks }) {
  const { side, from, to, fallsAt } = piece;
  const hinge = hingeOf(piece);
  const { hole } = use(SetContext);

  if (hole !== null) {
    const middle = (from + to) / 2;

    return (
      <Moving pivot={[middle, 0]} fallsAt={fallsAt} hole={hole}>
        <group position-x={-middle}>
          <Top cut={piece} marks={marks} />
        </group>
      </Moving>
    );
  }

  return (
    <>
      <Moving
        pivot={[hinge, -THICKNESS]}
        fallsAt={fallsAt}
        fallTo={late => ({
          y: -fallOf(late, HOLD_SECONDS),
          turn: -side * tiltOf(late),
          isGone: late > HOLD_SECONDS + SINK_SECONDS,
        })}
      >
        <group position={[-hinge, THICKNESS, 0]}>
          <Top cut={piece} marks={marks} />
        </group>
      </Moving>
      <Moving pivot={[0, 0]} fallsAt={fallsAt} fallTo={late => ({ y: -1.6 * fallOf(late) })}>
        <Foot cut={piece} />
      </Moving>
    </>
  );
}

function Moving({
  pivot: [x, y],
  fallsAt,
  fallTo,
  hole,
  children,
}: {
  pivot: [x: number, y: number];
  fallsAt: number | null;
  fallTo?: (late: number) => { y: number; turn?: number; isGone?: boolean };
  hole?: Hole;
  children: ReactNode;
}) {
  const groupRef = useRef<Group>(null);
  const { step } = use(SetContext);
  const secondsAt = useStepClock();
  const lateAt = useFallClock(fallsAt);

  useFrame(({ clock }) => {
    const late = lateAt(clock.elapsedTime);

    if (groupRef.current === null) {
      return;
    }

    if (hole !== undefined && late >= 0) {
      pullAway(groupRef.current, { from: [x, y, RULER.z], hole, progress: late / RISE_DELAY });

      return;
    }

    const { y: fallen, turn = 0, isGone = false } = fallTo?.(late) ?? { y: 0 };

    groupRef.current.position.set(
      x + quakeOf(step, secondsAt(clock.elapsedTime), fallsAt ?? PIECES_TOLD_AT),
      y + fallen,
      RULER.z,
    );

    groupRef.current.rotation.z = turn;

    groupRef.current.visible = !isGone;
  });

  return (
    <group ref={groupRef} position={[x, y, RULER.z]}>
      {children}
    </group>
  );
}

const isIn = (block: Cut, { from, to }: Cut) =>
  (from + to) / 2 > block.from && (from + to) / 2 < block.to;

const insideBlock = ({ from, to }: Cut, insetOf: (block: Cut) => number) => {
  const block = BLOCKS.find(other => isIn(other, { from, to })) ?? { from, to };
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

const footOf = (cut: Cut) => insideBlock(cut, ({ from, to }) => (to - from) * FOOT.inset);

// WARNING: foam around each piece would show the cuts, so the right answer, before the pieces fall
function RulerFoam({ safe, pieces, isTold }: { safe: Cut[]; pieces: Piece[]; isTold: boolean }) {
  const blocks = BLOCKS.map(block => ({
    cut: block,
    fallsAt: pieces.find(piece => isIn(block, piece))?.fallsAt ?? null,
  }));

  const kept = safe.filter(cut =>
    blocks.some(({ fallsAt, cut: block }) => fallsAt !== null && isIn(block, cut)),
  );

  return [...blocks, ...(isTold ? kept.map(cut => ({ cut, fallsAt: null })) : [])].map(
    ({ cut, fallsAt }) => {
      const { x, width } = footOf(cut);

      return (
        <Foam
          key={`${cut.from} ${cut.to}`}
          fallsAt={fallsAt}
          position={[x, RULER.z]}
          size={[width, RULER.depth * FOOT.depth]}
        />
      );
    },
  );
}

function Foot({ cut }: { cut: Cut }) {
  const { tower } = use(AmbienceContext);
  const { x, width } = footOf(cut);

  if (tower === null) {
    return null;
  }

  return (
    <mesh
      receiveShadow
      position={[x, -THICKNESS - FOOT.height / 2, 0]}
      geometry={barOf([width, FOOT.height, RULER.depth * FOOT.depth])}
    >
      <meshLambertMaterial vertexColors color={tower} />
    </mesh>
  );
}
