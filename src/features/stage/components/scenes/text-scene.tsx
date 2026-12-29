import type { TvPlayer } from '@/features/game/lib/round-view';
import { isRevealed } from '@/features/game/lib/steps/steps';
import { Characters } from '@/features/stage/components/characters';
import { Platform } from '@/features/stage/components/platform';
import { Sign } from '@/features/stage/components/sign';
import { GAIN_HEIGHT } from '@/features/stage/lib/gain';
import { BLOCK, OVER_SIGN, type textSet } from '@/features/stage/lib/sets/text';
import { PAINT } from '@/lib/paint';

const BLOCK_PAINTS = [PAINT.coral, PAINT.sky, PAINT.sun, PAINT.candy, PAINT.grape];

export function TextScene({
  players,
  set: { round, blocks, order, partOf },
}: {
  players: TvPlayer[];
  set: ReturnType<typeof textSet>;
}) {
  const isTold = isRevealed(round);
  const isRight = ({ gain }: TvPlayer) => gain > 0 && isTold;

  return (
    <>
      {players.map((player, index) => (
        <Platform
          key={player.name}
          fallsAt={order.falls.get(index) ?? null}
          steadyAt={order.toldAt}
          position={blocks[index] ?? [0, 0]}
          size={BLOCK.size}
          hasBulbs={false}
          colour={
            isRight(player) ? PAINT.leaf : (BLOCK_PAINTS[index % BLOCK_PAINTS.length] ?? PAINT.sun)
          }
        />
      ))}
      <Characters
        players={players}
        partOf={partOf}
        captions={players.map(
          (player, index) =>
            player.answer !== null && (
              <Sign
                key={player.name}
                text={String(player.answer)}
                isRight={isRight(player)}
                fallsAt={order.falls.get(index) ?? null}
              />
            ),
        )}
        hasGains={round.step === 'reveal'}
        gainHeightOf={index =>
          players[index]?.answer === null || (isTold && players[index]?.gain === 0)
            ? GAIN_HEIGHT
            : OVER_SIGN
        }
      />
    </>
  );
}
