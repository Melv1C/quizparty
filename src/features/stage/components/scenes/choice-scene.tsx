import type { TvPlayer } from '@/features/game/lib/round-view';
import { isRevealed } from '@/features/game/lib/steps/steps';
import { Characters } from '@/features/stage/components/characters';
import { ChoiceBoard } from '@/features/stage/components/choice-board';
import { Platform } from '@/features/stage/components/platform';
import { StartPlatform } from '@/features/stage/components/start-platform';
import { PLATFORM, platformX } from '@/features/stage/lib/platforms';
import type { choiceSet } from '@/features/stage/lib/sets/choice';
import { choicePaint, PAINT } from '@/lib/paint';

export function ChoiceScene({
  players,
  set: { round, order, partOf },
}: {
  players: TvPlayer[];
  set: ReturnType<typeof choiceSet>;
}) {
  const { choices, rightAnswer } = round;

  const colourOf = (choice: number) =>
    isRevealed(round) && choice === rightAnswer ? PAINT.leaf : choicePaint(choice);

  return (
    <>
      <StartPlatform />
      {choices.map((choice, index) => (
        <Platform
          key={choice}
          fallsAt={order.falls.get(index) ?? null}
          steadyAt={order.toldAt}
          position={[platformX(index, choices.length), PLATFORM.z]}
          size={PLATFORM.size}
          colour={colourOf(index)}
        >
          <group position={[0, -1, PLATFORM.size[1] / 2]}>
            <ChoiceBoard choice={index} text={choice} colour={colourOf(index)} />
          </group>
        </Platform>
      ))}
      <Characters players={players} partOf={partOf} hasGains={round.step === 'reveal'} />
    </>
  );
}
