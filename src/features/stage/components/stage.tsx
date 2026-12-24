import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { MathUtils, Vector3 } from 'three';

import { formatNumber } from '@/features/game/lib/number';
import { letterOf, type RoundView, type TvPlayer } from '@/features/game/lib/round-view';
import { ordinalOf, wordingOf } from '@/features/game/lib/wording';
import type { Part } from '@/features/stage/lib/motion';
import { layRuler, standOn } from '@/features/stage/lib/ruler';

import { Character } from './character';
import { Platform } from './platform';
import { Ruler } from './ruler';

const COLOURS = [
  '#e6332a',
  '#2f6bff',
  '#ffc21a',
  '#1fa84a',
  '#ff7a1a',
  '#8b3fe0',
  '#ff6fb5',
  '#19c5d1',
  '#8a5a34',
  '#a8d92b',
  '#f4f1e8',
  '#33324a',
];

const START = { position: [0, 3], size: [14, 6], colour: '#ffd98a' } satisfies {
  position: [number, number];
  size: [number, number];
  colour: string;
};

const PLATFORM = { size: [6, 6] satisfies [number, number], gap: 6.6, z: -6, colour: '#ff9f6b' };
const SAFE_COLOUR = '#5fd08a';

const VIEWS = {
  lobby: { camera: new Vector3(0, 9, 19), target: new Vector3(0, 0.5, 3) },
  round: { camera: new Vector3(0, 17, 17), target: new Vector3(0, 0, -0.6) },
  ruler: { camera: new Vector3(0, 17, 17), target: new Vector3(0, 0, -3) },
  podium: { camera: new Vector3(0, 9, 21), target: new Vector3(0, 1.5, -2) },
};

const PODIUM = [
  { place: 1, x: 0, top: 3.6, colour: '#ffc21a' },
  { place: 2, x: -6, top: 2.2, colour: '#c9ced9' },
  { place: 3, x: 6, top: 1, colour: '#e0915a' },
];

const viewOf = (round: RoundView | null) => {
  if (round === null) {
    return VIEWS.lobby;
  }

  if (round.step === 'podium') {
    return VIEWS.podium;
  }

  return round.type === 'number' ? VIEWS.ruler : VIEWS.round;
};

const DROP_DELAY = 0.9;

const spread = (index: number, perRow: number, gap: number) =>
  ((index % perRow) - (perRow - 1) / 2) * gap;

const homeOf = (index: number) =>
  [spread(index, 6, 2.2), 4.4 - Math.floor(index / 6) * 2.8] satisfies [number, number];

const platformX = (choice: number) => spread(choice, 4, PLATFORM.gap);

const spotOn = (choice: number, rank: number) =>
  [
    platformX(choice) + spread(rank, 3, 1.7),
    PLATFORM.z + 2.1 - Math.floor(rank / 3) * 1.4,
  ] satisfies [number, number];

const finishOf = (players: TvPlayer[], index: number) => {
  const place = players[index]?.place;
  const block = PODIUM.find(other => other.place === place);

  if (block === undefined) {
    return { home: homeOf(index) };
  }

  const rank = players.slice(0, index).filter(other => other.place === place).length;
  const perRow = Math.min(3, players.filter(other => other.place === place).length);

  const home = [
    block.x + spread(rank, perRow, 1.7),
    PLATFORM.z + 1.4 - Math.floor(rank / 3) * 1.4,
  ] satisfies [number, number];

  return {
    home,
    ground: block.top,
    delay: (3 - block.place) * DROP_DELAY,
    outcome: place === 1 ? ('wins' as const) : ('stays' as const),
  };
};

const playOnRuler = (players: TvPlayer[], rightAnswer: number | null) => {
  const answers = players.map(({ answer }) => answer);
  const given = answers.filter(answer => answer !== null);
  const runRuler = layRuler(given);
  const ruler = rightAnswer === null ? runRuler : layRuler([...given, rightAnswer]);
  const [runEnds, spots] = [standOn(runRuler, answers), standOn(ruler, answers)];
  const bestGain = Math.max(...players.map(({ gain }) => gain));

  const partOf = (index: number) => {
    const [spot, runEnd] = [spots[index], runEnds[index]];

    return spot && runEnd
      ? {
          target: spot,
          runEnd,
          outcome: players[index]?.gain === bestGain ? ('wins' as const) : ('stays' as const),
        }
      : {};
  };

  return { ruler, partOf };
};

const playOnPlatforms = (players: TvPlayer[], rightAnswer: number | null) => (index: number) => {
  const answer = players[index]?.answer ?? null;

  if (answer === null) {
    return {};
  }

  const rank = players.slice(0, index).filter(other => other.answer === answer).length;

  return {
    target: spotOn(answer, rank),
    outcome: answer === rightAnswer ? ('wins' as const) : ('falls' as const),
  };
};

/** The 3D scene: one character per player, and one platform per choice or a giant ruler. */
export function Stage({ players, round }: { players: TvPlayer[]; round: RoundView | null }) {
  const isPodium = round?.step === 'podium';
  const step = round?.step === 'ranking' ? 'reveal' : (round?.step ?? 'lobby');

  return (
    <Canvas aria-hidden shadows camera={{ position: VIEWS.lobby.camera, fov: 42 }}>
      <color attach="background" args={['#bfe3ff']} />
      <ambientLight intensity={1.4} />
      <directionalLight castShadow position={[5, 14, 8]} intensity={2.2}>
        <orthographicCamera attach="shadow-camera" args={[-16, 16, 16, -16]} />
      </directionalLight>
      <CameraMove view={viewOf(round)} />
      <group key={isPodium ? 'podium' : round?.text}>
        <Platform {...START} step={step} isSafe={false} />
        <Scenery players={players} round={round} step={step} />
      </group>
    </Canvas>
  );
}

function Scenery({
  players,
  round,
  step,
}: {
  players: TvPlayer[];
  round: RoundView | null;
  step: Part['step'];
}) {
  if (round === null) {
    return <Characters players={players} step={step} partOf={() => ({})} />;
  }

  if (round.step === 'podium') {
    return (
      <>
        {PODIUM.map(({ place, x, top, colour }) => (
          <Platform
            key={place}
            step={step}
            isSafe
            position={[x, PLATFORM.z]}
            size={PLATFORM.size}
            top={top}
            colour={colour}
            label={ordinalOf(place)}
          />
        ))}
        <Characters players={players} step={step} partOf={index => finishOf(players, index)} />
      </>
    );
  }

  const { rightAnswer } = round;

  if (round.type === 'number') {
    const { ruler, partOf } = playOnRuler(players, rightAnswer);

    return (
      <>
        <Ruler
          step={step}
          ruler={ruler}
          right={
            rightAnswer === null
              ? null
              : { number: rightAnswer, text: wordingOf(round, rightAnswer) }
          }
        />
        <Characters players={players} step={step} partOf={partOf} showNumbers />
      </>
    );
  }

  return (
    <>
      {round.choices.map((choice, index) => (
        <Platform
          key={choice}
          step={step}
          isSafe={index === rightAnswer}
          position={[platformX(index), PLATFORM.z]}
          size={PLATFORM.size}
          colour={index === rightAnswer ? SAFE_COLOUR : PLATFORM.colour}
          label={`${letterOf(index)} · ${choice}`}
        />
      ))}
      <Characters players={players} step={step} partOf={playOnPlatforms(players, rightAnswer)} />
    </>
  );
}

function Characters({
  players,
  step,
  partOf,
  showNumbers = false,
}: {
  players: TvPlayer[];
  step: Part['step'];
  partOf: (index: number) => Partial<Part>;
  showNumbers?: boolean;
}) {
  const isLastAt = (answer: number, index: number) =>
    players.findLastIndex(other => other.answer === answer) === index;

  return players.map(({ name, answer }, index) => (
    <Character
      key={name}
      name={name}
      number={
        showNumbers && answer !== null && isLastAt(answer, index) ? formatNumber(answer) : null
      }
      colour={COLOURS[index] ?? '#ffffff'}
      part={{
        step,
        home: homeOf(index),
        target: homeOf(index),
        outcome: 'falls',
        ...partOf(index),
      }}
    />
  ));
}

function CameraMove({ view }: { view: (typeof VIEWS)['lobby'] }) {
  const targetRef = useRef(VIEWS.lobby.target.clone());

  useFrame(({ camera }, delta) => {
    const pull = MathUtils.clamp(delta * 4, 0, 1);

    camera.position.lerp(view.camera, pull);

    camera.lookAt(targetRef.current.lerp(view.target, pull));
  });

  return null;
}
