import { useEffect, useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';

const LABEL = { width: 512, height: 112 };

const drawLabel = (name: string) => {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  Object.assign(canvas, LABEL);

  if (context !== null) {
    context.font = "800 64px 'Rubik Variable', sans-serif";
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.lineWidth = 14;
    context.lineJoin = 'round';
    context.strokeStyle = '#ffffff';
    context.fillStyle = '#1c1a2e';

    context.strokeText(name, LABEL.width / 2, LABEL.height / 2, LABEL.width - 20);

    context.fillText(name, LABEL.width / 2, LABEL.height / 2, LABEL.width - 20);
  }

  const texture = new CanvasTexture(canvas);

  texture.colorSpace = SRGBColorSpace;

  return texture;
};

/** A player on the stage, with their name above their head. */
export function Character({
  name,
  colour,
  position,
}: {
  name: string;
  colour: string;
  position: [number, number, number];
}) {
  const label = useMemo(() => drawLabel(name), [name]);

  useEffect(
    () => () => {
      label.dispose();
    },
    [label],
  );

  return (
    <group position={position}>
      <mesh castShadow position-y={0.75}>
        <capsuleGeometry args={[0.45, 0.6]} />
        <meshStandardMaterial color={colour} />
      </mesh>
      <mesh castShadow position-y={1.75}>
        <sphereGeometry args={[0.4]} />
        <meshStandardMaterial color={colour} />
      </mesh>
      <sprite position-y={2.5} scale={[2.4, (2.4 * LABEL.height) / LABEL.width, 1]}>
        <spriteMaterial map={label} depthTest={false} />
      </sprite>
    </group>
  );
}
