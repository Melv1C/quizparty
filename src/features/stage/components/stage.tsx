import { Canvas } from '@react-three/fiber';

import { Character } from './character';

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

const FLOOR_COLOUR = '#ffd98a';
const PER_ROW = 4;

const placeOf = (index: number) =>
  [
    ((index % PER_ROW) - (PER_ROW - 1) / 2) * 2.4,
    0,
    3 - Math.floor(index / PER_ROW) * 3.2,
  ] satisfies [number, number, number];

/** The 3D scene: one character per player. */
export function Stage({ players }: { players: string[] }) {
  return (
    <Canvas
      aria-hidden
      shadows
      camera={{ position: [0, 10, 11], fov: 42 }}
      onCreated={({ camera }) => {
        camera.lookAt(0, 0.6, 0);
      }}
    >
      <color attach="background" args={['#bfe3ff']} />
      <ambientLight intensity={1.4} />
      <directionalLight castShadow position={[5, 10, 6]} intensity={2.2}>
        <orthographicCamera attach="shadow-camera" args={[-10, 10, 10, -10]} />
      </directionalLight>
      <mesh receiveShadow rotation-x={-Math.PI / 2}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color={FLOOR_COLOUR} />
      </mesh>
      {players.map((name, index) => (
        <Character
          key={name}
          name={name}
          colour={COLOURS[index] ?? '#ffffff'}
          position={placeOf(index)}
        />
      ))}
    </Canvas>
  );
}
