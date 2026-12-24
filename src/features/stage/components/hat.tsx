import { HATS, keyOf, type HatPart } from '@/features/character/lib/hats';
import type { Look } from '@/features/character/lib/look';

/** A hat, for a head with a radius of 1 around the origin. */
export function Hat({ hat, opacity }: { hat: Look['hat']; opacity: number }) {
  return HATS[hat].parts.map(part => <Piece key={keyOf(part)} part={part} opacity={opacity} />);
}

function Piece({ part, opacity }: { part: HatPart; opacity: number }) {
  const { paint, x = 0, y, z = 0 } = part;

  if (part.shape === 'ball') {
    return (
      <mesh castShadow position={[x, y, z]}>
        <sphereGeometry args={[part.radius, 14, 10]} />
        <meshLambertMaterial color={paint} transparent opacity={opacity} />
      </mesh>
    );
  }

  const { height, bottom, top, tilt = 0 } = part;

  return (
    <group position={[x, y, z]} rotation-z={tilt}>
      <mesh castShadow position-y={height / 2}>
        <cylinderGeometry args={[top, bottom, height, 20]} />
        <meshLambertMaterial color={paint} transparent opacity={opacity} />
      </mesh>
    </group>
  );
}
