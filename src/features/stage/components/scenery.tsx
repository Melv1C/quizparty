import type { TvPlayer } from '@/features/game/lib/round-view';
import type { StageSet } from '@/features/stage/lib/sets/set-of';

import { Characters } from './characters';
import { BluffScene } from './scenes/bluff-scene';
import { ChoiceScene } from './scenes/choice-scene';
import { NumberScene } from './scenes/number-scene';
import { PodiumScene } from './scenes/podium-scene';
import { TextScene } from './scenes/text-scene';
import { StartPlatform } from './start-platform';

export function Scenery({ players, set }: { players: TvPlayer[]; set: StageSet }) {
  if (set.kind === 'lobby') {
    return (
      <>
        <StartPlatform />
        <Characters players={players} partOf={set.partOf} />
      </>
    );
  }

  if (set.kind === 'choice') {
    return <ChoiceScene players={players} set={set} />;
  }

  if (set.kind === 'number') {
    return <NumberScene players={players} set={set} />;
  }

  if (set.kind === 'text') {
    return <TextScene players={players} set={set} />;
  }

  return set.kind === 'bluff' ? (
    <BluffScene players={players} set={set} />
  ) : (
    <PodiumScene players={players} set={set} />
  );
}
