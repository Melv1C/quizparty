// PROTOTYPE, throwaway. V2: the result, the gestures with their words, and the friends to aim at.
import { Pause } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { CharacterDrawing, HeadDrawing } from '@/features/character/components/drawings';
import { LeaveGame } from '@/features/game/components/leave-game';
import { RefusedAnswers } from '@/features/game/components/refused-answers';
import { cn } from '@/lib/utils';

import {
  gesturesOf,
  ME,
  moodOf,
  MY_LOOK,
  openingOf,
  othersOf,
  pick,
  REFUSED,
  WORDS,
  type Scene,
} from './fake-game';
import type { Ammo, EarlyGesture, Reaction } from './store';

const GESTURE_REST = 2200;
const THROW_REST = 1300;

const GESTURES: Record<EarlyGesture, { icon: string; label: string }> = {
  dance: { icon: '🕺', label: 'Danser' },
  laugh: { icon: '🤣', label: 'Rire' },
  tease: { icon: '🍑', label: 'Narguer' },
  clap: { icon: '👏', label: 'Bravo' },
  rage: { icon: '😡', label: 'Rager' },
};

const AMMO: { ammo: Ammo; icon: string; label: string }[] = [
  { ammo: 'tomato', icon: '🍅', label: 'Tomate' },
  { ammo: 'pie', icon: '🥧', label: 'Tarte' },
  { ammo: 'heart', icon: '💖', label: 'Cœur' },
];

export function MergedPad({
  scene,
  summary: { title, detail },
  onReact,
}: {
  scene: Scene;
  summary: { title: string; detail: string };
  onReact: (reaction: Reaction) => void;
}) {
  const { moment, count, isCaptain } = scene;
  const mood = moodOf(ME, scene);
  const others = othersOf(count);
  const [isOpen, setIsOpen] = useState(openingOf(moment) === 0);
  const [refused, setRefused] = useState(isCaptain && moment === 'text' ? REFUSED : []);
  const [ammo, setAmmo] = useState<Ammo>('tomato');
  const [said, setSaid] = useState<string | null>(null);
  const [isResting, setIsResting] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const isCorrecting = refused.length > 0;
  const icon = AMMO.find(other => other.ammo === ammo)?.icon;

  useEffect(() => {
    const opening = setTimeout(() => {
      setIsOpen(true);
    }, openingOf(moment));

    return () => {
      clearTimeout(opening);
    };
  }, [moment]);

  const rest = (time: number) => {
    setIsResting(true);

    barRef.current?.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], time);

    setTimeout(() => {
      setIsResting(false);

      setSaid(null);
    }, time);
  };

  return (
    <>
      {isCaptain && moment !== 'lobby' && (
        <nav className="flex h-16 shrink-0 items-center gap-2 px-3">
          <Button variant="secondary" size="icon" aria-label="Pause">
            <Pause aria-hidden />
          </Button>
          <Button variant="secondary">Passer</Button>
          <Button variant="secondary">Joueurs</Button>
          <Button variant="secondary" className="ml-auto">
            Arrêter
          </Button>
        </nav>
      )}
      <div className="flex min-h-0 flex-1 flex-col justify-center gap-3 px-4 pt-3">
        <div className="flex items-center gap-4">
          <div className="shrink-0 [&>svg]:h-24">
            <CharacterDrawing look={MY_LOOK} />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl leading-none font-display">{title}</h1>
            {said === null ? (
              <p className="mt-1.5 text-sm text-muted-foreground">{detail}</p>
            ) : (
              <p className="mt-1.5 inline-block rounded-2xl rounded-tl-none border-2 bg-card px-3 py-1 font-display">
                {said}
              </p>
            )}
          </div>
        </div>
        {isCorrecting ? (
          <RefusedAnswers
            answers={refused}
            onAccept={answer => {
              setRefused(refused.filter(other => other !== answer));
            }}
          />
        ) : (
          <div
            inert={!isOpen}
            className={cn(
              'flex flex-col gap-3 transition-opacity duration-300',
              !isOpen && 'opacity-0',
            )}
          >
            <div className="h-1.5 overflow-hidden rounded-full bg-foreground/15">
              <div ref={barRef} className="h-full origin-left bg-foreground" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {gesturesOf(mood).map(gesture => (
                <Button
                  key={gesture}
                  variant="outline"
                  className="h-18 flex-col gap-1 px-0 disabled:opacity-80"
                  disabled={isResting}
                  onClick={() => {
                    const text = pick(WORDS[mood][gesture]) ?? '';

                    rest(GESTURE_REST);

                    setSaid(text);

                    onReact({ kind: 'gesture', from: ME, gesture, text });
                  }}
                >
                  <span aria-hidden className="text-3xl leading-none">
                    {GESTURES[gesture].icon}
                  </span>
                  {GESTURES[gesture].label}
                </Button>
              ))}
            </div>
            <div className="mt-1 flex items-center justify-between gap-2">
              <h2 className="font-display">Lance sur…</h2>
              <div className="flex gap-1.5">
                {AMMO.map(({ ammo: other, icon: otherIcon, label }) => (
                  <Button
                    key={other}
                    variant="swatch"
                    aria-label={label}
                    aria-pressed={ammo === other}
                    className="h-11 w-14 px-0 text-2xl"
                    onClick={() => {
                      setAmmo(other);
                    }}
                  >
                    {otherIcon}
                  </Button>
                ))}
              </div>
            </div>
            <div className={cn('grid gap-2', count === 12 ? 'grid-cols-4' : 'grid-cols-3')}>
              {others.map(({ name, look }) => (
                <Friend
                  key={name}
                  name={name}
                  icon={icon}
                  isResting={isResting}
                  onThrow={() => {
                    rest(THROW_REST);

                    onReact({ kind: 'throw', from: ME, to: name, ammo });
                  }}
                >
                  <HeadDrawing look={look} />
                </Friend>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="shrink-0 pt-16">
        <LeaveGame hasTv isRemote={false} onSend={() => undefined} />
      </div>
    </>
  );
}

function Friend({
  name,
  icon,
  isResting,
  onThrow,
  children,
}: {
  name: string;
  icon: string | undefined;
  isResting: boolean;
  onThrow: () => void;
  children: ReactNode;
}) {
  const flyingRef = useRef<HTMLSpanElement>(null);

  return (
    <Button
      variant="outline"
      aria-label={`Lancer sur ${name}`}
      className="relative h-19 min-w-0 flex-col gap-0 overflow-hidden p-1 disabled:opacity-80"
      disabled={isResting}
      onClick={() => {
        flyingRef.current?.animate(
          [
            { transform: 'translateY(3rem) scale(1.4)', opacity: 1 },
            { transform: 'rotate(300deg)', opacity: 1, offset: 0.7 },
            { transform: 'scale(2.2) rotate(300deg)', opacity: 0 },
          ],
          { duration: 450, easing: 'ease-out' },
        );

        onThrow();
      }}
    >
      {children}
      <span className="w-full truncate text-xs">{name}</span>
      <span
        ref={flyingRef}
        aria-hidden
        className="absolute inset-0 flex items-center justify-center text-4xl opacity-0"
      >
        {icon}
      </span>
    </Button>
  );
}
