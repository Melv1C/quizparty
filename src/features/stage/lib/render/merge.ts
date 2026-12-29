import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  MathUtils,
  Matrix4,
  Mesh,
  MeshLambertMaterial,
  Vector3,
  type Object3D,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

import { SURFACE } from '@/features/stage/lib/worlds/surface';

const SHADE = { low: 0.62, height: 3 };

type PlainMesh = Mesh<BufferGeometry, MeshLambertMaterial>;

const isPlain = (object: Object3D): object is PlainMesh =>
  object instanceof Mesh &&
  object.material instanceof MeshLambertMaterial &&
  object.material.map === null;

const shadeAt = (height: number) =>
  MathUtils.lerp(SHADE.low, 1, MathUtils.smoothstep(height, SURFACE, SURFACE + SHADE.height));

const place = new Vector3();
const facing = new Vector3();
const colour = new Color();

const painted = ({ geometry, material, matrixWorld }: PlainMesh, toGroup: Matrix4) => {
  const piece =
    material.flatShading && geometry.index !== null ? geometry.toNonIndexed() : geometry;

  if (material.flatShading) {
    piece.computeVertexNormals();
  }

  const position = piece.getAttribute('position');
  const normal = piece.getAttribute('normal');
  const own = material.vertexColors ? piece.getAttribute('color') : null;
  const colours = new BufferAttribute(new Float32Array(position.count * 3), 3);

  for (let index = 0; index < position.count; index += 1) {
    const { y } = place.fromBufferAttribute(position, index).applyMatrix4(matrixWorld);

    const upward = facing.fromBufferAttribute(normal, index).transformDirection(matrixWorld).y;

    colour.set(1, 1, 1);

    if (own !== null) {
      colour.fromBufferAttribute(own, index);
    }

    colour
      .multiply(material.color)
      .multiplyScalar(MathUtils.lerp(shadeAt(y), 1, Math.max(0, upward)))
      .toArray(colours.array, index * 3);
  }

  return new BufferGeometry()
    .setIndex(piece.index?.clone() ?? Array.from({ length: position.count }, (_, index) => index))
    .setAttribute('position', position.clone())
    .setAttribute('normal', normal.clone())
    .setAttribute('color', colours)
    .applyMatrix4(new Matrix4().multiplyMatrices(toGroup, matrixWorld));
};

/** The plain meshes of a group, and one geometry for each side they show, with their colours. They are darker near the bottom of the world. */
export const mergeStill = (group: Object3D) => {
  group.updateWorldMatrix(true, true);

  const toGroup = group.matrixWorld.clone().invert();
  const meshes: PlainMesh[] = [];

  group.traverse(object => {
    if (isPlain(object)) {
      meshes.push(object);
    }
  });

  const merge = (isDouble: boolean) => {
    const pieces = meshes
      .filter(({ material }) => (material.side === DoubleSide) === isDouble)
      .map(mesh => painted(mesh, toGroup));

    return pieces.length === 0 ? null : mergeGeometries(pieces);
  };

  return { meshes, oneSided: merge(false), twoSided: merge(true) };
};
