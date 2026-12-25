import { Canvas } from '@react-three/fiber';
import { useEffect, useState } from 'react';

import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import type { Scene } from '@/features/stage/lib/camera';
import { focusOf } from '@/features/stage/lib/parts';
import { loadFont } from '@/features/stage/lib/texture';

import { BallPit } from './ball-pit';
import { CameraMove } from './camera-move';
import { KeepSmooth } from './keep-smooth';
import { Scenery } from './scenery';
import { ShowLights } from './show-lights';
import { ToyBox } from './toy-box';

const ROOM = '#bfe3ff';

const MAX_DPR = 1.5;
const MIN_DPR = 0.7;

// WARNING: the scene draws its texts once, on textures: before the font is there, they keep another one
const useFontReady = () => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const load = async () => {
      await loadFont();

      setIsReady(true);
    };

    void load();
  }, []);

  return isReady;
};

/** The 3D scene: a giant toy box, where each moment of the game brings its own blocks. */
export function Stage({ players, round }: { players: TvPlayer[]; round: RoundView | null }) {
  const isFontReady = useFontReady();
  const [maxDpr, setMaxDpr] = useState(MAX_DPR);
  const step = round?.step === 'ranking' ? 'reveal' : (round?.step ?? 'lobby');

  const scene: Scene = {
    step: round?.step ?? 'lobby',
    type: round?.type ?? 'choice',
    focusX: round === null ? null : focusOf(players, round),
  };

  if (!isFontReady) {
    return null;
  }

  return (
    <Canvas aria-hidden shadows flat dpr={[Math.min(1, maxDpr), maxDpr]} camera={{ fov: 42 }}>
      <color attach="background" args={[ROOM]} />
      <ShowLights scene={scene} />
      <CameraMove scene={scene} />
      <KeepSmooth
        onSlow={() => {
          setMaxDpr(Math.max(MIN_DPR, maxDpr * 0.8));
        }}
      />
      <ToyBox />
      <BallPit step={step} />
      <group key={round?.step === 'podium' ? 'podium' : round?.text}>
        <Scenery players={players} round={round} step={step} />
      </group>
    </Canvas>
  );
}
