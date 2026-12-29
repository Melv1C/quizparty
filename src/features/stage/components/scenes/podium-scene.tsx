import type { TvPlayer } from '@/features/game/lib/round-view';
import { podiumDropAt } from '@/features/game/lib/steps/drops';
import { ordinalOf } from '@/features/game/lib/wording';
import { Characters } from '@/features/stage/components/characters';
import { Confetti } from '@/features/stage/components/confetti';
import { Label } from '@/features/stage/components/label';
import { Platform } from '@/features/stage/components/platform';
import { StartPlatform } from '@/features/stage/components/start-platform';
import { PLATFORM } from '@/features/stage/lib/platforms';
import { PODIUM, type podiumSet } from '@/features/stage/lib/sets/podium';
import { MEDALS } from '@/lib/paint';

export function PodiumScene({
  players,
  set: { partOf },
}: {
  players: TvPlayer[];
  set: ReturnType<typeof podiumSet>;
}) {
  return (
    <>
      <StartPlatform />
      {PODIUM.map(({ place, x, top }) => (
        <Platform
          key={place}
          fallsAt={null}
          position={[x, PLATFORM.z]}
          size={PLATFORM.size}
          top={top}
          colour={MEDALS[place]}
        >
          <group position={[0, -1.3, PLATFORM.size[1] / 2]}>
            <Label text={ordinalOf(place)} width={9} height={0} />
          </group>
        </Platform>
      ))}
      <Confetti delay={podiumDropAt(1)} />
      <Characters players={players} partOf={partOf} />
    </>
  );
}
