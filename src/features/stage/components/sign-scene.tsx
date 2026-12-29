import { toldAt } from '@/features/game/lib/fall/times';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { BLOCK, blockOf } from '@/features/stage/lib/fall/blocks';
import { blockOrder } from '@/features/stage/lib/fall/order';
import { GAIN_HEIGHT } from '@/features/stage/lib/gain';
import type { Part } from '@/features/stage/lib/motion';
import { playOnBlocks } from '@/features/stage/lib/parts';
import { PAINT } from '@/lib/paint';

import { Characters } from './characters';
import { Platform } from './platform';
import { Sign } from './sign';

const BLOCK_PAINTS = [PAINT.coral, PAINT.sky, PAINT.sun, PAINT.candy, PAINT.grape];

/** A free-text question: everyone lifts a sign on their own block, and the wrong blocks collapse one by one. */
export function SignScene({
  players,
  round,
  step,
}: {
  players: TvPlayer[];
  round: RoundView;
  step: Part['step'];
}) {
  const falls = blockOrder(players, round.text);
  const isTold = step === 'reveal' && round.step !== 'fall';
  const isRight = ({ gain }: TvPlayer) => gain > 0 && isTold;

  return (
    <>
      {players.map((player, index) => (
        <Platform
          key={player.name}
          step={step}
          fallsAt={falls.get(index) ?? null}
          steadyAt={toldAt({ type: 'text' })}
          position={blockOf(index, players.length)}
          size={BLOCK.size}
          hasBulbs={false}
          colour={
            isRight(player) ? PAINT.leaf : (BLOCK_PAINTS[index % BLOCK_PAINTS.length] ?? PAINT.sun)
          }
        />
      ))}
      <Characters
        players={players}
        step={step === 'run' ? 'question' : step}
        partOf={playOnBlocks(players, round.text)}
        captions={players.map(
          (player, index) =>
            player.answer !== null && (
              <Sign
                key={player.name}
                step={step}
                text={String(player.answer)}
                isRight={isRight(player)}
                fallsAt={falls.get(index) ?? null}
              />
            ),
        )}
        hasGains={round.step === 'reveal'}
        gainHeightOf={index =>
          players[index]?.answer === null || (isTold && players[index]?.gain === 0)
            ? GAIN_HEIGHT
            : 5.2
        }
      />
    </>
  );
}
