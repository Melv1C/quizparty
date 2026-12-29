import { pointsOf } from '@/features/game/lib/number';
import { LINES_MOVE_AT } from '@/features/game/lib/ranking-lines';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { WINNER_TOLD_AT } from '@/features/game/lib/steps/drops';
import { useIsPast } from '@/features/game/lib/use-is-past';

import { resultTitle, titleOnPodium, titleOnRanking, trapTitle } from './titles';

const TOLD_AT: Partial<Record<RoundView['step'], number>> = {
  ranking: LINES_MOVE_AT,
  podium: WINNER_TOLD_AT,
};

/** What a player has just won, or their place, in words for screen readers. The other steps say it themselves. */
export function Announcement({ player }: { player: PlayerView }) {
  const { round, gain, points } = player;
  const isTold = useIsPast(TOLD_AT[round?.step ?? 'question'] ?? 0);

  if (round === null || player.isWaiting || !isTold) {
    return null;
  }

  return {
    question: null,
    vote: null,
    run: null,
    fall: null,
    reveal: `${resultTitle(player)} ${trapTitle(player) ?? ''} ${gain > 0 ? `+${pointsOf(gain)}.` : ''}`,
    ranking: `${titleOnRanking(player)} Tu as ${pointsOf(points)}.`,
    podium: `${titleOnPodium(player)} Tu as ${pointsOf(points)}.`,
  }[round.step];
}
