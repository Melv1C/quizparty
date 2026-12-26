import type { TvPlayer } from '@/features/game/lib/round-view';
import { GAIN_HEIGHT } from '@/features/stage/lib/gain';
import type { Part } from '@/features/stage/lib/motion';
import { blockOf, playOnBlocks } from '@/features/stage/lib/parts';
import { PAINT } from '@/lib/paint';

import { Characters } from './characters';
import { Platform } from './platform';
import { Sign } from './sign';

const BLOCK_SIZE = [2.6, 2.6] satisfies [number, number];
const BLOCK_PAINTS = [PAINT.coral, PAINT.sky, PAINT.sun, PAINT.candy, PAINT.grape];

/** A free-text question: everyone lifts a sign on their own block, and the wrong blocks collapse. */
export function SignScene({
  players,
  step,
  hasGains,
}: {
  players: TvPlayer[];
  step: Part['step'];
  hasGains: boolean;
}) {
  return (
    <>
      {players.map(({ name, gain }, index) => (
        <Platform
          key={name}
          step={step}
          isSafe={gain > 0}
          position={blockOf(index, players.length)}
          size={BLOCK_SIZE}
          colour={gain > 0 ? PAINT.leaf : (BLOCK_PAINTS[index % BLOCK_PAINTS.length] ?? PAINT.sun)}
        />
      ))}
      <Characters
        players={players}
        step={step === 'run' ? 'question' : step}
        partOf={playOnBlocks(players)}
        captions={players.map(
          ({ name, answer, gain }) =>
            answer !== null && (
              <Sign key={name} step={step} text={String(answer)} isRight={gain > 0} />
            ),
        )}
        hasGains={hasGains}
        gainHeightOf={index =>
          players[index]?.answer === null || (step === 'reveal' && players[index]?.gain === 0)
            ? GAIN_HEIGHT
            : 5.2
        }
      />
    </>
  );
}
