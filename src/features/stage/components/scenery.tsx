import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { ordinalOf, wordingOf } from '@/features/game/lib/wording';
import { PLATFORM, platformX, PODIUM } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';
import { finishOf, playOnPlatforms, playOnRuler } from '@/features/stage/lib/parts';
import { CHOICE_PAINTS, PAINT } from '@/lib/paint';

import { Characters } from './characters';
import { ChoiceBoard } from './choice-board';
import { Confetti } from './confetti';
import { Label } from './label';
import { Platform } from './platform';
import { Ruler } from './ruler';
import { SignScene } from './sign-scene';

const MEDALS = ['#ffc21a', '#c9ced9', '#e0915a'];
const WINNER_DELAY = Math.max(...PODIUM.map(({ delay }) => delay));

/** What stands in the toy box for this moment of the game, with the characters on it. */
export function Scenery({
  players,
  round,
  step,
}: {
  players: TvPlayer[];
  round: RoundView | null;
  step: Part['step'];
}) {
  if (round === null) {
    return <Characters players={players} step={step} partOf={() => ({})} />;
  }

  if (round.step === 'podium') {
    return (
      <>
        {PODIUM.map(({ place, x, top }) => (
          <Platform
            key={place}
            step={step}
            isSafe
            position={[x, PLATFORM.z]}
            size={PLATFORM.size}
            top={top}
            colour={MEDALS[place - 1] ?? PAINT.sun}
          >
            <group position={[0, -1.3, PLATFORM.size[1] / 2]}>
              <Label text={ordinalOf(place)} width={9} height={0} />
            </group>
          </Platform>
        ))}
        <Confetti delay={WINNER_DELAY} />
        <Characters players={players} step={step} partOf={index => finishOf(players, index)} />
      </>
    );
  }

  const { rightAnswer } = round;

  if (round.type === 'text') {
    return <SignScene players={players} step={step} />;
  }

  if (round.type === 'number') {
    const right = typeof rightAnswer === 'number' ? rightAnswer : null;
    const { ruler, partOf } = playOnRuler(players, right);

    return (
      <>
        <Ruler
          step={step}
          ruler={ruler}
          right={right === null ? null : { number: right, text: wordingOf(round, right) }}
        />
        <Characters players={players} step={step} partOf={partOf} shows="number" />
      </>
    );
  }

  return (
    <>
      {round.choices.map((choice, index) => (
        <Platform
          key={choice}
          step={step}
          isSafe={index === rightAnswer}
          position={[platformX(index), PLATFORM.z]}
          size={PLATFORM.size}
          colour={index === rightAnswer ? PAINT.leaf : (CHOICE_PAINTS[index] ?? PAINT.sun)}
        >
          <group position={[0, -1, PLATFORM.size[1] / 2]}>
            <ChoiceBoard
              choice={index}
              text={choice}
              colour={index === rightAnswer ? PAINT.leaf : (CHOICE_PAINTS[index] ?? PAINT.sun)}
            />
          </group>
        </Platform>
      ))}
      <Characters players={players} step={step} partOf={playOnPlatforms(players, rightAnswer)} />
    </>
  );
}
