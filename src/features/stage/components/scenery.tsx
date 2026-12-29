import { toldAt } from '@/features/game/lib/fall/times';
import { formatNumber } from '@/features/game/lib/number';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { ordinalOf, wordingOf } from '@/features/game/lib/wording';
import { platformOrder, START_FALLS_AT } from '@/features/stage/lib/fall/order';
import { playOnRuler } from '@/features/stage/lib/fall/play-on-ruler';
import { GAIN_HEIGHT } from '@/features/stage/lib/gain';
import { PLATFORM, platformX } from '@/features/stage/lib/layout';
import { START, type Part } from '@/features/stage/lib/motion';
import { finishOf, playOnPlatforms } from '@/features/stage/lib/parts';
import { PODIUM, WINNER_DELAY } from '@/features/stage/lib/podium';
import { CHOICE_PAINTS, PAINT } from '@/lib/paint';

import { BluffScene } from './bluff/bluff-scene';
import { Characters } from './characters';
import { ChoiceBoard } from './choice-board';
import { Confetti } from './confetti';
import { Label } from './label';
import { Platform } from './platform';
import { AnswerArrow } from './ruler/answer-arrow';
import { Ruler } from './ruler/ruler';
import { SignScene } from './sign-scene';

const MEDALS = ['#ffc21a', '#c9ced9', '#e0915a'];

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
    return (
      <>
        <StartPlatform step={step} />
        <Characters players={players} step={step} />
      </>
    );
  }

  if (round.step === 'podium') {
    return (
      <>
        <StartPlatform step={step} />
        {PODIUM.map(({ place, x, top }) => (
          <Platform
            key={place}
            step={step}
            fallsAt={null}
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
  const isTold = rightAnswer !== null && round.step !== 'fall';
  const hasGains = round.step === 'reveal';

  if (round.type === 'bluff') {
    return (
      <>
        <StartPlatform step={step} />
        <BluffScene players={players} round={round} step={step} />
      </>
    );
  }

  if (round.type === 'text') {
    return <SignScene players={players} round={round} step={step} />;
  }

  if (round.type === 'number') {
    const right = typeof rightAnswer === 'number' ? rightAnswer : null;
    const { ruler, safe, pieces, partOf } = playOnRuler(players, right);

    const isLastWith = (index: number) =>
      index === players.findLastIndex(({ answer }) => answer === players[index]?.answer);

    return (
      <>
        <StartPlatform step={step} />
        <Ruler step={step} marks={ruler.marks} safe={safe} pieces={pieces} isTold={isTold} />
        {right !== null && (
          <AnswerArrow step={step} x={ruler.xOf(right)} text={wordingOf(round, right)} />
        )}
        <Characters
          players={players}
          step={step}
          partOf={partOf}
          captions={players.map(
            ({ name, answer }, index) =>
              typeof answer === 'number' &&
              isLastWith(index) && (
                <Label key={name} text={formatNumber(answer)} width={3.4} height={3.6} />
              ),
          )}
          hasGains={hasGains}
          gainHeightOf={index => (isLastWith(index) ? 4 : GAIN_HEIGHT)}
        />
      </>
    );
  }

  const falls = platformOrder(round);

  const colourOf = (choice: number) =>
    isTold && choice === rightAnswer ? PAINT.leaf : (CHOICE_PAINTS[choice] ?? PAINT.sun);

  return (
    <>
      <StartPlatform step={step} />
      {round.choices.map((choice, index) => (
        <Platform
          key={choice}
          step={step}
          fallsAt={falls.get(index) ?? null}
          steadyAt={toldAt(round)}
          position={[platformX(index, round.choices.length), PLATFORM.z]}
          size={PLATFORM.size}
          colour={colourOf(index)}
        >
          <group position={[0, -1, PLATFORM.size[1] / 2]}>
            <ChoiceBoard choice={index} text={choice} colour={colourOf(index)} />
          </group>
        </Platform>
      ))}
      <Characters
        players={players}
        step={step}
        partOf={playOnPlatforms(players, round)}
        hasGains={hasGains}
      />
    </>
  );
}

function StartPlatform({ step }: { step: Part['step'] }) {
  return (
    <Platform
      step={step}
      fallsAt={START_FALLS_AT}
      position={[0, START.z]}
      size={START.size}
      colour={PAINT.sun}
    />
  );
}
