import { COLOURS } from '@/features/character/lib/drawing';
import { votesOn } from '@/features/game/lib/bluff/lies';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';
import { Characters } from '@/features/stage/components/characters';
import { Platform } from '@/features/stage/components/platform';
import { blocksOf } from '@/features/stage/lib/bluff/blocks';
import { labelsOnProposals, playOnProposals } from '@/features/stage/lib/bluff/parts';
import { lieOrder } from '@/features/stage/lib/fall/order';
import type { Part } from '@/features/stage/lib/motion';
import { CHOICE_PAINTS, PAINT } from '@/lib/paint';
import { SITE_NAME } from '@/lib/site';

import { FlipBoard } from './flip-board';

/** The vote of a bluff: everyone runs to a proposal, then the lies fall one by one, and each board tells who wrote it. */
export function BluffScene({
  players,
  round,
  step,
}: {
  players: TvPlayer[];
  round: Extract<RoundView, { type: 'bluff' }>;
  step: Part['step'];
}) {
  const { choices, authors, rightAnswer } = round;
  const { falls, toldAt } = lieOrder(players, round);
  const isTold = rightAnswer !== null && round.step !== 'fall';

  const votes = votesOn(
    choices.length,
    players.map(({ answer }) => answer),
  );

  const blocks = blocksOf(choices.length).map((block, proposal) => ({
    block,
    proposal,
    text: choices[proposal] ?? '',
    fallsAt: falls.get(proposal) ?? null,
    colour:
      isTold && proposal === rightAnswer
        ? PAINT.leaf
        : (CHOICE_PAINTS[proposal % CHOICE_PAINTS.length] ?? PAINT.sun),
  }));

  const paintOf = (author: string | null | undefined) => {
    const look = players.find(({ name }) => name === author)?.look;

    return look === undefined ? '#ffffff' : COLOURS[look.colour].paint;
  };

  return (
    <>
      {blocks.map(({ block: { x, z, size, top }, text, fallsAt, colour }) => (
        <Platform
          key={text}
          step={step}
          fallsAt={fallsAt}
          steadyAt={toldAt}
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
              step={step}
              proposal={proposal}
              text={text}
              colour={colour}
              width={size[0]}
              fallsAt={fallsAt}
              author={authors[proposal] ?? SITE_NAME}
              paint={paintOf(authors[proposal])}
              trapped={votes[proposal] ?? 0}
            />
          </group>
        ))}
      <Characters
        players={players}
        step={step}
        partOf={playOnProposals(players, round)}
        labelsOf={labelsOnProposals(players, round)}
        hasGains={round.step === 'reveal'}
      />
    </>
  );
}
