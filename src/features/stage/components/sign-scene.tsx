import type { TvPlayer } from '@/features/game/lib/round-view';
import { GAIN_HEIGHT } from '@/features/stage/lib/gain';
import { spread } from '@/features/stage/lib/layout';
import type { Part } from '@/features/stage/lib/motion';
import { PAINT } from '@/lib/paint';

import { Characters } from './characters';
import { Platform } from './platform';
import { Sign } from './sign';

const BLOCK_SIZE = [2.6, 2.6] satisfies [number, number];
const BLOCK_PAINTS = [PAINT.coral, PAINT.sky, PAINT.sun, PAINT.candy, PAINT.grape];

const blockOf = (index: number, count: number) => {
  const perRow = Math.min(6, count);
  const front = count > 6 ? 2.4 : -0.6;

  return [spread(index, perRow, 3.9), front - Math.floor(index / 6) * 6.6] satisfies [
    number,
    number,
  ];
};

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
        partOf={index => {
          const block = blockOf(index, players.length);
          const isRight = (players[index]?.gain ?? 0) > 0;

          return {
            home: block,
            target: block,
            outcome: isRight ? 'wins' : 'falls',
            isHolding: (players[index]?.answer ?? null) !== null,
          };
        }}
        captions={players.map(
          ({ name, answer, gain }) =>
            answer !== null && (
              <Sign
                key={name}
                text={String(answer)}
                isRight={gain > 0}
                isDropped={step === 'reveal' && gain === 0}
              />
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
