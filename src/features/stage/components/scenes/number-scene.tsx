import { wordingOf } from '@/features/game/lib/answer-wording';
import { formatNumber } from '@/features/game/lib/number';
import type { TvPlayer } from '@/features/game/lib/round-view';
import { isRevealed } from '@/features/game/lib/steps/steps';
import { Characters } from '@/features/stage/components/characters';
import { Label } from '@/features/stage/components/label';
import { AnswerArrow } from '@/features/stage/components/ruler/answer-arrow';
import { Ruler } from '@/features/stage/components/ruler/ruler';
import { StartPlatform } from '@/features/stage/components/start-platform';
import { GAIN_HEIGHT } from '@/features/stage/lib/gain';
import { OVER_NUMBER, type numberSet } from '@/features/stage/lib/sets/number';

export function NumberScene({
  players,
  set: { round, marks, safe, pieces, focus, partOf },
}: {
  players: TvPlayer[];
  set: ReturnType<typeof numberSet>;
}) {
  const { rightAnswer } = round;

  const isLastWith = (index: number) =>
    index === players.findLastIndex(({ answer }) => answer === players[index]?.answer);

  return (
    <>
      <StartPlatform />
      <Ruler marks={marks} safe={safe} pieces={pieces} isTold={isRevealed(round)} />
      {rightAnswer !== null && focus !== null && (
        <AnswerArrow x={focus.x} text={wordingOf(round, rightAnswer)} />
      )}
      <Characters
        players={players}
        partOf={partOf}
        captions={players.map(
          ({ name, answer }, index) =>
            typeof answer === 'number' &&
            isLastWith(index) && (
              <Label key={name} text={formatNumber(answer)} width={3.4} height={3.6} />
            ),
        )}
        hasGains={round.step === 'reveal'}
        gainHeightOf={index => (isLastWith(index) ? OVER_NUMBER : GAIN_HEIGHT)}
      />
    </>
  );
}
