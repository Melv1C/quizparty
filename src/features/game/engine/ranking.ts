import type { Game } from './game';
import { gainOf } from './score';

const placeOf = (points: number, all: number[]) => all.filter(other => other > points).length + 1;

/** Read a player's place, and how many places this round won them. */
export function rankingOf({ players, round }: Game) {
  const points = new Map(players.map(player => [player.secret, player.points]));

  const before = new Map(
    players.map(player => [player.secret, player.points - gainOf(round, player.secret)]),
  );

  const isFirstRanking = [...before.values()].every(other => other === 0);

  return (secret: string) => {
    const place = placeOf(points.get(secret) ?? 0, [...points.values()]);
    const placeBefore = placeOf(before.get(secret) ?? 0, [...before.values()]);

    return { place, placeBefore, move: isFirstRanking ? 0 : placeBefore - place };
  };
}
