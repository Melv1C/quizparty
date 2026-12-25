import { useDrawnTexture, type Size } from '@/features/stage/lib/texture';

/** A drawing that floats in the scene, over everything else, and always faces the camera. */
export function Billboard({
  size,
  width,
  draw,
}: {
  /** Of the drawing, in pixels */
  size: Size;
  /** In the scene */
  width: number;
  draw: (context: CanvasRenderingContext2D) => void;
}) {
  const texture = useDrawnTexture(size, draw);

  return (
    <sprite scale={[width, (width * size.height) / size.width, 1]}>
      <spriteMaterial map={texture} depthTest={false} toneMapped={false} />
    </sprite>
  );
}
