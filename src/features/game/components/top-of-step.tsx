import type { RoundView } from '@/features/game/lib/round-view';
import { momentKeyOf } from '@/features/game/lib/steps/moment';

const showTop = (element: HTMLElement | null) => {
  if (element !== null) {
    globalThis.scrollTo(0, 0);

    element.parentElement?.scrollTo(0, 0);
  }
};

/** Shows each step of the game from its top: the page would keep the scroll of the one before. Goes first in what scrolls. */
export function TopOfStep({ round }: { round: RoundView | null }) {
  return <span key={momentKeyOf(round)} ref={showTop} hidden />;
}
