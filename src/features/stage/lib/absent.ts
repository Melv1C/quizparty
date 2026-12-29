import type { TvPlayer } from '@/features/game/lib/round-view';

export const absentBefore = (players: TvPlayer[], end = players.length) =>
  players.slice(0, end).filter(({ answer }) => answer === null).length;
