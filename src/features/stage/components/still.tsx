import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { DoubleSide, Mesh, MeshLambertMaterial, type Group } from 'three';

import { mergeStill } from '@/features/stage/lib/render/merge';

const ONE_SIDED = new MeshLambertMaterial({ vertexColors: true });
const TWO_SIDED = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide });

/** Things that never move nor change, drawn at once: the GPU takes one call for all, and not one for each. What has a texture stays on its own. */
export function Still({ children }: { children: ReactNode }) {
  const groupRef = useRef<Group>(null);

  useLayoutEffect(() => {
    const group = groupRef.current;

    if (group === null) {
      return;
    }

    const { meshes, oneSided, twoSided } = mergeStill(group);

    const merged = [
      ...(oneSided === null ? [] : [new Mesh(oneSided, ONE_SIDED)]),
      ...(twoSided === null ? [] : [new Mesh(twoSided, TWO_SIDED)]),
    ];

    for (const mesh of meshes) {
      mesh.visible = false;
    }

    for (const mesh of merged) {
      mesh.renderOrder = 1;

      group.add(mesh);
    }

    return () => {
      for (const mesh of meshes) {
        mesh.visible = true;
      }

      for (const mesh of merged) {
        mesh.removeFromParent();

        mesh.geometry.dispose();
      }
    };
  }, []);

  return <group ref={groupRef}>{children}</group>;
}
