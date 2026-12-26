import { Button } from '@/components/ui/button';
import { LINES, momentOf } from '@/features/game/lib/lines';
import type { ClientMessage } from '@/features/game/lib/messages';
import { gestureSchema, type Gesture } from '@/features/game/lib/reactions';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { cn } from '@/lib/utils';

const GESTURES: Record<Gesture, { icon: string; label: string }> = {
  dance: { icon: '🕺', label: 'Danser' },
  laugh: { icon: '🤣', label: 'Rire' },
  clap: { icon: '👏', label: 'Bravo' },
  rage: { icon: '😡', label: 'Rager' },
  cry: { icon: '😭', label: 'Pleurer' },
  wave: { icon: '👋', label: 'Coucou' },
};

/** The gestures and the lines of a player: each block rests while one of its reactions plays. It keeps its place before it opens, and its height when the lines change. */
export function ReactionPad({
  player: { canReact, gesture, line, gain },
  round: { step, isPaused },
  onSend,
}: {
  player: PlayerView;
  round: RoundView;
  onSend: (message: ClientMessage) => void;
}) {
  const moment = momentOf(step, gain);

  return (
    <div
      inert={!canReact}
      className={cn(
        'flex flex-col gap-4 transition-opacity duration-300',
        !canReact && 'opacity-0',
      )}
    >
      <section aria-label="Gestes" className="grid grid-cols-3 gap-2">
        {gestureSchema.options.map(option => {
          const { icon, label } = GESTURES[option];
          const isPlaying = gesture?.gesture === option;

          return (
            <Button
              key={option}
              size="gesture"
              variant={isPlaying ? 'playing' : 'outline'}
              aria-pressed={isPlaying}
              disabled={gesture !== null || isPaused}
              onClick={() => {
                onSend({ type: 'gesture', gesture: option });
              }}
            >
              <span aria-hidden className="text-3xl leading-none">
                {icon}
              </span>
              {label}
            </Button>
          );
        })}
      </section>
      <section aria-label="Répliques" className="flex min-h-37 flex-wrap content-start gap-2">
        {LINES[moment].map((text, index) => {
          const isPlaying = line?.line.moment === moment && line.line.index === index;

          return (
            <Button
              key={text}
              size="line"
              variant={isPlaying ? 'playing' : 'outline'}
              aria-pressed={isPlaying}
              disabled={line !== null || isPaused}
              onClick={() => {
                onSend({ type: 'line', line: { moment, index } });
              }}
            >
              {text}
            </Button>
          );
        })}
      </section>
    </div>
  );
}
