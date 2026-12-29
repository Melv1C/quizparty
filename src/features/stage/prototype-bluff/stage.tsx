import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import { MathUtils, Vector3 } from 'three';

import { COLOURS } from '@/features/character/lib/drawing';
import type { TvPlayer } from '@/features/game/lib/round-view';
import type { World } from '@/features/game/lib/worlds';
import { Characters } from '@/features/stage/components/characters';
import { KeepSmooth } from '@/features/stage/components/keep-smooth';
import { ShowLights } from '@/features/stage/components/lights/show-lights';
import { Platform } from '@/features/stage/components/platform';
import { Ice } from '@/features/stage/components/worlds/ice';
import { Jungle } from '@/features/stage/components/worlds/jungle';
import { Pirates } from '@/features/stage/components/worlds/pirates';
import { Snack } from '@/features/stage/components/worlds/snack';
import { Space } from '@/features/stage/components/worlds/space/space';
import { ToyBox } from '@/features/stage/components/worlds/toy-box';
import { Volcano } from '@/features/stage/components/worlds/volcano';
import { AMBIENCES, SuspenseContext, WorldContext } from '@/features/stage/lib/ambience';
import type { Scene } from '@/features/stage/lib/camera';
import { FallsContext } from '@/features/stage/lib/fall/falls';
import { HoleContext } from '@/features/stage/lib/fall/hole';
import { orbitAt } from '@/features/stage/lib/fall/orbit';
import { START_FALLS_AT } from '@/features/stage/lib/fall/order';
import { closestShot, FIELD_OF_VIEW } from '@/features/stage/lib/framing';
import { homeOf } from '@/features/stage/lib/layout';
import { MineContext } from '@/features/stage/lib/mine';
import { START, type Part } from '@/features/stage/lib/motion';
import { shakeOf } from '@/features/stage/lib/surface';
import { loadFont } from '@/features/stage/lib/texture';
import { useStepClock } from '@/features/stage/lib/use-step-clock';
import { PAINT } from '@/lib/paint';

import { Board, FlipBoard, Lit, Signature } from './board';
import {
  blocksOf,
  fallsOf,
  isSurprise,
  letterOf,
  signatureOf,
  spotOn,
  type Fall,
  type Look,
  type Params,
  type Proposal,
} from './model';

export type Step = 'question' | 'run' | 'fall' | 'reveal';

type Vector = [number, number, number];

const DECORS = {
  'toy-box': ToyBox,
  volcano: Volcano,
  jungle: Jungle,
  snack: Snack,
  ice: Ice,
  pirates: Pirates,
  space: Space,
} satisfies Record<World, unknown>;

const PAINTS = [PAINT.coral, PAINT.sky, PAINT.sun, PAINT.candy, '#b98aff'];

type Blocks = ReturnType<typeof blocksOf>;

const SPACES = {
  tv: {
    question: { left: -0.97, right: 0.97, bottom: -0.95, top: 0.7 },
    run: { left: -0.97, right: 0.97, bottom: -0.93, top: 0.74 },
    fall: { left: -0.97, right: 0.97, bottom: -0.93, top: 0.74 },
    reveal: { left: -0.97, right: 0.97, bottom: -0.55, top: 0.74 },
    close: { left: -0.6, right: 0.6, bottom: -0.6, top: 0.5 },
  },
  distance: {
    question: { left: -0.98, right: 0.98, bottom: -0.96, top: 0.96 },
    run: { left: -0.98, right: 0.98, bottom: -0.96, top: 0.96 },
    fall: { left: -0.98, right: 0.98, bottom: -0.96, top: 0.96 },
    reveal: { left: -0.98, right: 0.98, bottom: -0.96, top: 0.96 },
    close: { left: -0.85, right: 0.85, bottom: -0.9, top: 0.85 },
  },
};

const HEAD = 3.3;

const cornersOf = ({ x, z, top, size: [width, depth] }: Blocks[number], isInAir: boolean) =>
  [-1, 1].flatMap(side => [
    [x + side * (width / 2 + 0.5), top - (isInAir ? 0.5 : 3.4), z + depth / 2] satisfies Vector,
    [x + side * (width / 2 + 0.5), top + (isInAir ? 5.4 : HEAD), z] satisfies Vector,
  ]);

const LEAN = 0.25;

function Camera({
  step,
  blocks,
  falls,
  looks,
  params,
  playerCount,
  floaters,
}: {
  step: Step;
  blocks: Blocks;
  falls: Fall[];
  looks: Look[];
  params: Params;
  playerCount: number;
  floaters: Vector[];
}) {
  const at = useRef<{ position: Vector3; target: Vector3 } | null>(null);
  const secondsAt = useStepClock(step === 'reveal' ? 'fall' : step);
  const spaces = SPACES[params.ecran];
  const isInAir = params.disposition === 'pancartes';

  useFrame(({ camera, clock, size }, delta) => {
    const aspect = size.width / size.height;
    const seconds = secondsAt(clock.elapsedTime);
    const everything = blocks.flatMap(block => cornersOf(block, isInAir));

    const waiting = Array.from({ length: playerCount }, (_, index) => homeOf(index)).flatMap(
      ([x, z]) => [[x - 0.9, 0, z] satisfies Vector, [x + 0.9, HEAD, z] satisfies Vector],
    );

    const points = {
      question: [...everything, ...waiting],
      run: everything,
      fall: everything,
      reveal: [
        ...blocks.flatMap((block, index) =>
          params.nom !== 'pancarte' && falls.some(fall => fall.index === index)
            ? []
            : cornersOf(block, isInAir).map(
                ([x, y, z]) =>
                  [x + Math.sign(x - block.x) * 0.9, y + (y > 0 ? 1.4 : 0), z] satisfies Vector,
              ),
        ),
        ...floaters,
      ],
    }[step];

    const whole = closestShot({ points, space: spaces[step] }, aspect, 14);

    // Between two lies the camera stays on the last one: going back each time would make it swing
    const named =
      step === 'fall'
        ? falls.findLast(
            ({ namedAt }) =>
              namedAt !== null && seconds >= namedAt - (isSurprise(params.rythme) ? 0 : 0.35),
          )
        : undefined;

    // Before a fall, the camera only follows the spotlight, which also goes to the truth
    const look = step === 'fall' ? looks.findLast(({ at: from }) => seconds >= from) : undefined;
    const isLooking = look !== undefined && look.at > (named?.fallsAt ?? 0) + 0.3;
    const index = isLooking ? look.index : named?.index;
    const block = index === undefined ? undefined : blocks[index];
    const wanted = { position: new Vector3(...whole.camera), target: new Vector3(...whole.target) };

    if (block !== undefined && params.camera !== 'fixe') {
      const close = closestShot(
        { points: cornersOf(block, isInAir), space: spaces.close },
        aspect,
        9,
      );

      const share = params.camera === 'zoom' ? (isLooking ? 0.6 : 0.9) : LEAN;

      wanted.position.lerp(new Vector3(...close.camera), share);

      wanted.target.lerp(new Vector3(...close.target), share);
    }

    at.current ??= { position: wanted.position.clone(), target: wanted.target.clone() };

    const pull = MathUtils.damp(0, 1, step === 'fall' ? 5 : 2.6, Math.min(delta, 0.1));

    camera.position.copy(at.current.position.lerp(wanted.position, pull));

    camera.position.y +=
      step === 'fall'
        ? shakeOf(seconds, [...new Set(falls.map(({ fallsAt }) => fallsAt))]) * 0.7
        : 0;

    camera.lookAt(at.current.target.lerp(wanted.target, pull));
  });

  return null;
}

/** PROTOTYPE: the vote of a bluff, from the blocks that wait to the truth that stays up. */
export function BluffStage({
  params,
  step,
  proposals,
  players,
}: {
  params: Params;
  step: Step;
  proposals: Proposal[];
  players: TvPlayer[];
}) {
  const { monde, blocs, disposition, rythme } = params;
  const [isReady, setIsReady] = useState(false);
  const [hasShadows, setHasShadows] = useState(true);
  const suspenseRef = useRef(0);
  const { float, tower } = AMBIENCES[monde];
  const Decor = DECORS[monde];
  const blocks = blocksOf(blocs, disposition);
  const { falls, looks, toldAt } = fallsOf(proposals, rythme);
  const isLate = isSurprise(rythme);
  const lookAt = (seconds: number) => looks.findLast(({ at }) => seconds >= at);
  const partStep: Part['step'] = step === 'fall' ? 'reveal' : step;
  const isTold = step === 'reveal';
  const truth = proposals.findIndex(({ isTrue }) => isTrue);
  const frontEdge = Math.max(...blocks.map(({ z, size }) => z + size[1] / 2));
  const hole = tower === null ? { z: 2.9 + frontEdge } : null;
  const isInAir = disposition === 'pancartes';
  const boardWidth = blocks[0]?.size[0] ?? 4;

  useEffect(() => {
    void loadFont().then(() => {
      setIsReady(true);
    });
  }, []);

  if (!isReady) {
    return null;
  }

  const partOf = (index: number) => {
    const answer = Number(players[index]?.answer);
    const voters = proposals[answer]?.voters ?? [];

    const fastest = voters.toSorted(
      (a, b) => (players[a]?.faster ?? 0) - (players[b]?.faster ?? 0),
    );

    const block = blocks[answer];

    return block === undefined
      ? {}
      : ({
          target: spotOn(block, fastest.indexOf(index), voters.length),
          ...(params.nom === 'pancarte' && {
            afloat: [
              spotOn(block, fastest.indexOf(index), voters.length)[0],
              spotOn(block, fastest.indexOf(index), voters.length)[1] + 4.4,
            ] satisfies [number, number],
          }),
          rise: block.top,
          ground: 0,
          outcome: answer === truth ? 'wins' : 'falls',
          actsAt: falls.find(fall => fall.index === answer)?.fallsAt ?? toldAt,
        } satisfies Partial<Part>);
  };

  const floaters: Vector[] =
    hole === null
      ? players.flatMap((_, index) => {
          const part: Partial<Part> = partOf(index);
          const { outcome, target = [0, 0], afloat: [x, z] = target } = part;

          return outcome === 'falls'
            ? [
                [x - 0.9, float + 0.8, z],
                [x + 0.9, float + 4, z],
              ]
            : [];
        })
      : Array.from({ length: 16 }, (_, turn) => {
          const { x, z } = orbitAt(hole, turn / 16);

          return [x, float + (turn % 2) * 3.4, z];
        });

  const scene = {
    step,
    type: 'choice',
    focusX: isTold ? (blocks[truth]?.x ?? null) : null,
    frame: null,
  } satisfies Scene;

  return (
    <Canvas aria-hidden shadows="percentage" flat dpr={[1, 1.5]} camera={{ fov: FIELD_OF_VIEW }}>
      <Camera
        step={step}
        blocks={blocks}
        falls={falls}
        looks={looks}
        params={params}
        playerCount={players.length}
        floaters={floaters}
      />
      <KeepSmooth
        onSlow={() => {
          setHasShadows(false);
        }}
      />
      <SuspenseContext value={suspenseRef}>
        <ShowLights
          key={monde}
          scene={scene}
          ambience={AMBIENCES[monde]}
          hasShadows={hasShadows}
          aim={seconds => {
            const look = step === 'fall' ? lookAt(seconds) : undefined;

            return look === undefined ? null : (blocks[look.index] ?? null);
          }}
        />
        <HoleContext value={hole}>
          <FallsContext
            value={
              partStep === 'reveal' ? [START_FALLS_AT, ...falls.map(({ fallsAt }) => fallsAt)] : []
            }
          >
            <Decor step={partStep} />
          </FallsContext>
          <WorldContext value={monde}>
            <MineContext value={params.ecran === 'distance' ? (players[0]?.name ?? null) : null}>
              <Platform
                step={partStep}
                fallsAt={START_FALLS_AT}
                position={[0, START.z]}
                size={START.size}
                colour={PAINT.sun}
              />
              {proposals.map((proposal, index) => {
                const block = blocks[index];
                const fall = falls.find(other => other.index === index);
                const colour = isTold && proposal.isTrue ? PAINT.leaf : (PAINTS[index % 5] ?? '');

                if (block === undefined) {
                  return null;
                }

                const { x, z, top, size } = block;
                const signedAt = proposal.isTrue ? toldAt : (fall?.namedAt ?? null);

                return (
                  <Platform
                    key={proposal.text}
                    step={partStep}
                    fallsAt={fall?.fallsAt ?? null}
                    steadyAt={toldAt}
                    position={[x, z]}
                    size={size}
                    top={top}
                    hasBulbs={false}
                    colour={colour}
                  >
                    {isInAir && (
                      <mesh position={[0, 2, -size[1] / 2 + 0.2]}>
                        <boxGeometry args={[0.25, 4, 0.25]} />
                        <meshLambertMaterial color={PAINT.cream} />
                      </mesh>
                    )}
                    <group position={isInAir ? [0, 4.4, -size[1] / 2 + 0.2] : [0, -1, size[1] / 2]}>
                      <Lit
                        step={partStep}
                        isLitAt={seconds => seconds < toldAt && lookAt(seconds)?.index === index}
                      >
                        {params.nom !== 'pancarte' && (
                          <Board
                            letter={letterOf(index)}
                            text={proposal.text}
                            colour={colour}
                            width={boardWidth}
                          />
                        )}
                      </Lit>
                      {signedAt !== null && (!isLate || proposal.isTrue) && (
                        <group renderOrder={1} position={[0, -0.52 * boardWidth, 0.3]}>
                          <Signature
                            step={partStep}
                            at={signedAt}
                            text={signatureOf(proposal)}
                            isTrue={proposal.isTrue}
                            width={boardWidth * 1.08}
                          />
                        </group>
                      )}
                    </group>
                  </Platform>
                );
              })}
              {params.nom === 'pancarte' &&
                proposals.map((proposal, index) => {
                  const block = blocks[index];
                  const author = players.find(({ name }) => name === proposal.author);

                  return (
                    block !== undefined && (
                      <group
                        key={proposal.text}
                        position={[block.x, block.top - 1, block.z + block.size[1] / 2]}
                      >
                        <FlipBoard
                          step={partStep}
                          at={falls.find(fall => fall.index === index)?.fallsAt ?? null}
                          letter={letterOf(index)}
                          text={proposal.text}
                          colour={
                            isTold && proposal.isTrue ? PAINT.leaf : (PAINTS[index % 5] ?? '')
                          }
                          author={signatureOf(proposal)}
                          paint={
                            author === undefined ? '#ffffff' : COLOURS[author.look.colour].paint
                          }
                          trapped={proposal.voters.length}
                          width={boardWidth}
                        />
                      </group>
                    )
                  );
                })}
              {isLate &&
                ['devant', 'dessus', 'auteur'].includes(params.nom) &&
                proposals.map((proposal, index) => {
                  const block = blocks[index];
                  const namedAt = falls.find(fall => fall.index === index)?.namedAt ?? null;

                  return (
                    block !== undefined &&
                    !(params.nom === 'auteur' && proposal.author !== null) &&
                    namedAt !== null && (
                      <group
                        key={proposal.text}
                        renderOrder={2}
                        position={[
                          block.x,
                          params.nom === 'devant' ? block.top - 0.6 : block.top + 2.4,
                          block.z + block.size[1] / 2,
                        ]}
                      >
                        <Signature
                          step={partStep}
                          at={namedAt + 0.12}
                          lasts={1.7}
                          text={signatureOf(proposal)}
                          isTrue={false}
                          width={boardWidth * 1.3}
                        />
                      </group>
                    )
                  );
                })}
              <Characters
                players={players}
                step={partStep}
                partOf={partOf}
                hasGains={isTold}
                captions={players.map(({ name }) => {
                  const lie = proposals.findIndex(({ author }) => author === name);
                  const namedAt = falls.find(({ index }) => index === lie)?.namedAt ?? null;

                  return (
                    isLate &&
                    params.nom === 'auteur' &&
                    namedAt !== null && (
                      <group key={name} renderOrder={2} position-y={4}>
                        <Signature
                          step={partStep}
                          at={namedAt + 0.12}
                          lasts={1.7}
                          text="C’était moi !"
                          isTrue={false}
                          width={5}
                        />
                      </group>
                    )
                  );
                })}
              />
            </MineContext>
          </WorldContext>
        </HoleContext>
      </SuspenseContext>
    </Canvas>
  );
}
