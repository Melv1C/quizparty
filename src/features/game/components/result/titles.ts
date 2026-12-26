import { LAST_QUESTION_FACTOR } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { ordinalOf } from '@/features/game/lib/wording';

/** What a player reads first at the reveal. */
export const resultTitle = ({ gain, answer, round }: PlayerView) => {
  if (round?.type === 'number' && gain > 0) {
    if (answer === round.rightAnswer) {
      return 'Pile !';
    }

    if (gain < (round.isLast ? 50 * LAST_QUESTION_FACTOR : 50)) {
      return 'Pas loin !';
    }
  }

  if (gain > 0) {
    return 'Bien joué !';
  }

  return answer === null ? 'Tu n’as pas répondu !' : 'Raté !';
};

/** What a player reads first at the ranking. */
export const titleOnRanking = ({ place, points }: Pick<PlayerView, 'place' | 'points'>) => {
  if (place > 1) {
    return `${ordinalOf(place)} place !`;
  }

  return points === 0 ? 'Tout le monde est à zéro !' : 'Tu es en tête !';
};

/** What a player reads first at the end of the game. */
export const titleOnPodium = (player: Pick<PlayerView, 'place' | 'points'>) => {
  if (player.points === 0 && player.place === 1) {
    return titleOnRanking(player);
  }

  return player.place === 1 ? 'Tu as gagné !' : `Tu finis ${ordinalOf(player.place)} !`;
};
