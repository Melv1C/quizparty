import { Canvas } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';

import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import type { World } from '@/features/game/lib/worlds';
import { FIELD_OF_VIEW } from '@/features/stage/lib/camera';
import { holeOf } from '@/features/stage/lib/fall/hole';
import { MineContext } from '@/features/stage/lib/mine';
import { speakersOf } from '@/features/stage/lib/reactions/bubbles';
import { SetContext, stageStepOf } from '@/features/stage/lib/set-context';
import { setOf } from '@/features/stage/lib/sets/set-of';
import { loadFont } from '@/features/stage/lib/texture';
import { AMBIENCES, AmbienceContext, SuspenseContext } from '@/features/stage/lib/worlds/ambience';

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
  const ambience = AMBIENCES[world];
  const Decor = DECORS[world];
  const isFontReady = useFontReady();
  const [hasShadows, setHasShadows] = useState(true);
  const [maxDpr, setMaxDpr] = useState(MAX_DPR);
  const bubblesRef = useRef<HTMLDivElement>(null);
  const suspenseRef = useRef(0);
  const speakers = speakersOf(players);
  const set = setOf(players, round);
  const { falls, isWide, focus, shotAt } = set;
  const hole = ambience.tower === null ? holeOf(set) : null;
  const frame = set.frameOf({ float: ambience.float, hole, isUnderTexts });
  const step = stageStepOf(round);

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
        <SetContext value={{ step, falls, isWide, hole }}>
          <SuspenseContext value={suspenseRef}>
            <AmbienceContext value={ambience}>
              <MineContext value={mine}>
                <CameraMove roundStep={round?.step ?? null} shotAt={shotAt} frame={frame} />
                <ShowLights key={world} round={round} focus={focus} hasShadows={hasShadows} />
                <Decor />
                <group key={round?.step === 'podium' ? 'podium' : round?.text}>
                  <Scenery players={players} set={set} />
                </group>
              </MineContext>
            </AmbienceContext>
          </SuspenseContext>
        </SetContext>
        <BubbleMove speakers={speakers} bubblesRef={bubblesRef} frame={frame} />
      </Canvas>
      <Bubbles ref={bubblesRef} speakers={speakers} />
    </>
  );
}
