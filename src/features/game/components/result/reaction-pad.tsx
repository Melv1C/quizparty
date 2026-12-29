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

/** The gestures and the lines of a player: each block rests while one of its reactions plays. It keeps its place at the bottom before it opens, and its height when the lines change. */
export function ReactionPad({
  player: { canReact, gesture, line, isRight },
  round: { step, isPaused },
  isCompact,
  onSend,
}: {
  player: PlayerView;
  round: RoundView;
  /** Stays in reach below a longer page */
  isCompact: boolean;
  onSend: (message: ClientMessage) => void;
}) {
  const moment = momentOf(step, isRight);
  const fade = cn('transition-opacity duration-300', !canReact && 'opacity-0');

  return (
    <div
      inert={!canReact}
      className={cn(
        'flex flex-col',
        fade,
        isCompact
          ? 'sticky bottom-0 z-10 -mx-4 gap-3 border-t-3 bg-background px-4 pt-3 pb-safe-3 short:contents'
          : 'gap-4',
      )}
    >
      <section
        aria-label="Gestes"
        className={cn(
          'grid gap-2',
          fade,
          isCompact
            ? 'grid-cols-6 short:sticky short:bottom-0 short:z-10 short:-mx-4 short:border-t-3 short:bg-background short:px-4 short:pt-2 short:pb-safe-3'
            : 'grid-cols-3',
        )}
      >
        {gestureSchema.options.map(option => {
          const { icon, label } = GESTURES[option];
          const isPlaying = gesture?.gesture === option;

          return (
            <Button
              key={option}
              size={isCompact ? 'swatch' : 'gesture'}
              variant={isPlaying ? 'playing' : 'outline'}
              aria-pressed={isPlaying}
              disabled={gesture !== null || isPaused}
              onClick={() => {
                onSend({ type: 'gesture', gesture: option });
              }}
            >
              <span aria-hidden className="text-2xl leading-none">
                {icon}
              </span>
              <span className={cn(isCompact && 'sr-only')}>{label}</span>
            </Button>
          );
        })}
      </section>
      <section
        aria-label="Répliques"
        className={cn(
          'flex gap-2',
          fade,
          isCompact
            ? '-mx-4 overflow-x-auto px-4 pb-1 landscape:min-h-37 landscape:flex-wrap landscape:content-start'
            : 'min-h-37 flex-wrap content-start',
        )}
      >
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
