// PROTOTYPE, throwaway. V3: gestures and words are two ways to react, which a player can mix.
import { Pause } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { CharacterDrawing } from '@/features/character/components/drawings';
import type { Look } from '@/features/character/lib/look';
import { LeaveGame } from '@/features/game/components/leave-game';
import { RefusedAnswers } from '@/features/game/components/refused-answers';
import { cn } from '@/lib/utils';

import { GESTURES_V3, linesOf, ME, MY_LOOK, openingOf, REFUSED, type Scene } from './fake-game';
import type { Gesture, Reaction } from './store';

const GESTURE_REST = 2400;
const LINE_REST = 2800;

interface Move {
  icon: string;
  label: string;
  face: Look['face'];
  /** Of one swing on the phone, in milliseconds */
  pace: number;
  from: string;
  to: string;
}

const MOVES: Record<Exclude<Gesture, 'tease'>, Move> = {
  dance: {
    icon: '🕺',
    label: 'Danser',
    face: 'happy',
    pace: 240,
    from: 'rotate(-14deg)',
    to: 'rotate(14deg) translateY(-0.6rem)',
  },
  laugh: {
    icon: '🤣',
    label: 'Rire',
    face: 'laughing',
    pace: 100,
    from: 'rotate(78deg)',
    to: 'rotate(92deg)',
  },
  clap: {
    icon: '👏',
    label: 'Bravo',
    face: 'happy',
    pace: 150,
    from: 'translateY(0)',
    to: 'translateY(-0.4rem)',
  },
  rage: {
    icon: '😡',
    label: 'Rager',
    face: 'grumpy',
    pace: 60,
    from: 'scale(1.12) translateX(-0.15rem)',
    to: 'scale(1.12) translateX(0.15rem)',
  },
  cry: {
    icon: '😭',
    label: 'Pleurer',
    face: 'grumpy',
    pace: 260,
    from: 'scaleY(1)',
    to: 'scaleY(0.9) translateY(0.3rem)',
  },
  wave: {
    icon: '👋',
    label: 'Coucou',
    face: 'happy',
    pace: 200,
    from: 'rotate(-8deg)',
    to: 'rotate(4deg)',
  },
};

export function SplitPad({
  scene,
  summary: { title, detail },
  onReact,
}: {
  scene: Scene;
  summary: { title: string; detail: string };
  onReact: (reaction: Reaction) => void;
}) {
  const { moment, isCaptain } = scene;
  const [isOpen, setIsOpen] = useState(openingOf(moment) === 0);
  const [refused, setRefused] = useState(isCaptain && moment === 'text' ? REFUSED : []);
  const [played, setPlayed] = useState<Exclude<Gesture, 'tease'> | null>(null);
  const [said, setSaid] = useState<string | null>(null);
  const pictureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const opening = setTimeout(() => {
      setIsOpen(true);
    }, openingOf(moment));

    return () => {
      clearTimeout(opening);
    };
  }, [moment]);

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
      <div className="flex min-h-0 flex-1 flex-col justify-center gap-5 px-4 pt-3">
        <div className="flex items-center gap-4">
          <div ref={pictureRef} className="shrink-0 [&>svg]:h-28">
            <CharacterDrawing
              look={{
                ...MY_LOOK,
                face: played === null ? MY_LOOK.face : MOVES[played].face,
                colour: played === 'rage' ? 'red' : MY_LOOK.colour,
              }}
            />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl leading-none font-display">{title}</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">{detail}</p>
          </div>
        </div>
        {refused.length > 0 ? (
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
              'flex flex-col gap-5 transition-opacity duration-300',
              !isOpen && 'opacity-0',
            )}
          >
            <section aria-label="Gestes" className="grid grid-cols-3 gap-2">
              {GESTURES_V3.filter(gesture => gesture !== 'tease').map(gesture => {
                const { icon, label, pace, from, to } = MOVES[gesture];

                return (
                  <Button
                    key={gesture}
                    variant={played === gesture ? 'default' : 'outline'}
                    className={cn(
                      'h-18 flex-col gap-1 px-0',
                      played === gesture && 'disabled:opacity-100',
                    )}
                    disabled={played !== null}
                    onClick={() => {
                      pictureRef.current?.animate([{ transform: from }, { transform: to }], {
                        duration: pace,
                        iterations: Math.round(GESTURE_REST / pace),
                        direction: 'alternate',
                        easing: 'ease-in-out',
                      });

                      setPlayed(gesture);

                      setTimeout(() => {
                        setPlayed(null);
                      }, GESTURE_REST);

                      onReact({ kind: 'gesture', from: ME, gesture });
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
            <section aria-label="Répliques" className="flex flex-wrap gap-2">
              {linesOf(ME, scene).map(text => (
                <Button
                  key={text}
                  variant={said === text ? 'default' : 'outline'}
                  className={cn(
                    'h-11 grow rounded-full rounded-bl-none px-3.5 md:h-11',
                    said === text && 'disabled:opacity-100',
                  )}
                  disabled={said !== null}
                  onClick={() => {
                    setSaid(text);

                    setTimeout(() => {
                      setSaid(null);
                    }, LINE_REST);

                    onReact({ kind: 'say', from: ME, text });
                  }}
                >
                  {text}
                </Button>
              ))}
            </section>
          </div>
        )}
      </div>
      <div className="shrink-0 pt-16">
        <LeaveGame hasTv isRemote={false} onSend={() => undefined} />
      </div>
    </>
  );
}
