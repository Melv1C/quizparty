import { Canvas } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';

import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import type { World } from '@/features/game/lib/worlds';
import {
  AMBIENCES,
  AsideContext,
  SuspenseContext,
  WorldContext,
} from '@/features/stage/lib/ambience';
import type { Scene } from '@/features/stage/lib/camera';
import { FallsContext, fallsIn } from '@/features/stage/lib/fall/falls';
import { HoleContext, holeOf } from '@/features/stage/lib/fall/hole';
import { FIELD_OF_VIEW, frameOf } from '@/features/stage/lib/framing';
import { MineContext } from '@/features/stage/lib/mine';
import { focusDepthOf, focusOf, partStepOf } from '@/features/stage/lib/parts';
import { speakersOf } from '@/features/stage/lib/reactions/bubbles';
import { loadFont } from '@/features/stage/lib/texture';

import { CameraMove } from './camera-move';
import { GiveUp } from './give-up';
import { KeepSmooth } from './keep-smooth';
import { ShowLights } from './lights/show-lights';
import { BubbleMove } from './reactions/bubble-move';
import { Bubbles } from './reactions/bubbles';
import { Scenery } from './scenery';
import { Ice } from './worlds/ice';
import { Jungle } from './worlds/jungle';
import { Pirates } from './worlds/pirates';
import { Snack } from './worlds/snack';
import { Space } from './worlds/space/space';
import { ToyBox } from './worlds/toy-box';
import { Volcano } from './worlds/volcano';

const DECORS = {
  'toy-box': ToyBox,
  volcano: Volcano,
  jungle: Jungle,
  snack: Snack,
  ice: Ice,
  pirates: Pirates,
  space: Space,
} satisfies Record<World, unknown>;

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

/** The 3D scene: a toy world, where each moment of the game brings its own blocks. */
export function Stage({
  world,
  players,
  round,
  mine = null,
  isUnderTexts = false,
  onTooSlow,
}: {
  world: World;
  players: TvPlayer[];
  round: RoundView | null;
  /** The name of the player to point at, on their own page */
  mine?: string | null;
  /** On the TV, which writes over the scene */
  isUnderTexts?: boolean;
  /** Drawing fewer pixels was not enough */
  onTooSlow?: (() => void) | undefined;
}) {
  const { float, tower } = AMBIENCES[world];
  const Decor = DECORS[world];
  const isFontReady = useFontReady();
  const [hasShadows, setHasShadows] = useState(true);
  const [maxDpr, setMaxDpr] = useState(MAX_DPR);
  const bubblesRef = useRef<HTMLDivElement>(null);
  const suspenseRef = useRef(0);
  const speakers = speakersOf(players);
  const falls = fallsIn(players, round);
  const hole = tower === null ? holeOf(round, players.length) : null;

  const scene: Scene = {
    step: round?.step ?? 'lobby',
    type: round?.type ?? 'choice',
    focusX: round === null ? null : focusOf(players, round),
    focusZ: focusDepthOf(round),
    frame: round === null ? null : frameOf(players, round, { float, hole, isUnderTexts }),
  };

  const step = partStepOf(scene);

  if (!isFontReady) {
    return null;
  }

  return (
    <>
      <Canvas
        aria-hidden
        shadows="percentage"
        flat
        dpr={[Math.min(1, maxDpr), maxDpr]}
        camera={{ fov: FIELD_OF_VIEW }}
      >
        <CameraMove scene={scene} shocks={hole === null ? falls : []} />
        <KeepSmooth
          onSlow={() => {
            if (hasShadows) {
              setHasShadows(false);
            } else {
              setMaxDpr(Math.max(MIN_DPR, maxDpr * 0.8));
            }
          }}
        />
        {maxDpr === MIN_DPR && onTooSlow !== undefined && <GiveUp onTooSlow={onTooSlow} />}
        <SuspenseContext value={suspenseRef}>
          <ShowLights
            key={world}
            scene={scene}
            ambience={AMBIENCES[world]}
            hasShadows={hasShadows}
          />
          <HoleContext value={hole}>
            <FallsContext value={falls}>
              <AsideContext value={round?.type === 'bluff' && round.step !== 'podium'}>
                <Decor step={step} />
              </AsideContext>
            </FallsContext>
            <group key={round?.step === 'podium' ? 'podium' : round?.text}>
              <WorldContext value={world}>
                <MineContext value={mine}>
                  <Scenery players={players} round={round} step={step} />
                </MineContext>
              </WorldContext>
            </group>
          </HoleContext>
        </SuspenseContext>
        <BubbleMove speakers={speakers} bubblesRef={bubblesRef} frame={scene.frame} />
      </Canvas>
      <Bubbles ref={bubblesRef} speakers={speakers} />
    </>
  );
}
