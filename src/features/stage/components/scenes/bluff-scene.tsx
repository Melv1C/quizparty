import { COLOURS } from '@/features/character/lib/drawing';
import { authorOf } from '@/features/game/lib/bluff/lies';
import type { TvPlayer } from '@/features/game/lib/round-view';
import { isRevealed } from '@/features/game/lib/steps/steps';
import { FlipBoard } from '@/features/stage/components/bluff/flip-board';
import { Characters } from '@/features/stage/components/characters';
import { Platform } from '@/features/stage/components/platform';
import { StartPlatform } from '@/features/stage/components/start-platform';
import type { bluffSet } from '@/features/stage/lib/sets/bluff';
import { choicePaint, PAINT } from '@/lib/paint';

export function BluffScene({
  players,
  set,
}: {
  players: TvPlayer[];
  set: ReturnType<typeof bluffSet>;
}) {
  const { round, order, votes, partOf, labelsOf } = set;
  const { choices, authors, rightAnswer } = round;

  const blocks = set.blocks.map((block, proposal) => ({
    block,
    proposal,
    text: choices[proposal] ?? '',
    fallsAt: order.falls.get(proposal) ?? null,
    colour: isRevealed(round) && proposal === rightAnswer ? PAINT.leaf : choicePaint(proposal),
  }));

  const paintOf = (author: string | null | undefined) => {
    const look = players.find(({ name }) => name === author)?.look;

    return look === undefined ? '#ffffff' : COLOURS[look.colour].paint;
  };

  return (
    <>
      <StartPlatform />
      {blocks.map(({ block: { x, z, size, top }, text, fallsAt, colour }) => (
        <Platform
          key={text}
          fallsAt={fallsAt}
          steadyAt={order.toldAt}
          position={[x, z]}
          size={size}
          top={top}
          hasBulbs={false}
          colour={colour}
        />
      ))}
      {blocks
        .filter(({ proposal }) => round.step !== 'ranking' || proposal === rightAnswer)
        .map(({ block: { x, z, size, top }, proposal, text, fallsAt, colour }) => (
          <group key={text} position={[x, top - 1, z + size[1] / 2]}>
            <FlipBoard
              proposal={proposal}
              text={text}
              colour={colour}
              width={size[0]}
              fallsAt={fallsAt}
              author={authorOf(round, proposal)}
              paint={paintOf(authors[proposal])}
              trapped={votes[proposal] ?? 0}
            />
          </group>
        ))}
      <Characters
        players={players}
        partOf={partOf}
        labelsOf={labelsOf}
        hasGains={round.step === 'reveal'}
      />
    </>
  );
}
