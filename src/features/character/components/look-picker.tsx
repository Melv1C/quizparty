import { X } from 'lucide-react';
import { useId, useState, type KeyboardEvent, type ReactNode } from 'react';

import { Panel } from '@/components/panel';
import { Button } from '@/components/ui/button';
import { COLOURS, FACES } from '@/features/character/lib/drawing';
import { HATS } from '@/features/character/lib/hats';
import { lookSchema, type Look, type PickedLook } from '@/features/character/lib/look';
import { INK } from '@/lib/paint';
import { cn } from '@/lib/utils';

import { CharacterDrawing, FaceDrawing, HatDrawing } from './drawings';

const { colour: colours, hat: hats, face: faces } = lookSchema.shape;

const PARTS = [
  { part: 'colour', title: 'Couleur' },
  { part: 'hat', title: 'Chapeau' },
  { part: 'face', title: 'Visage' },
] as const;

const COLUMNS = { colour: 'grid-cols-6', hat: 'grid-cols-4', face: 'grid-cols-3' };

const STEPS: Partial<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1 };

/** The dressing room of a player: their character, and one part of its look at a time. */
export function LookPicker({
  look,
  takenColours,
  onPick,
}: {
  look: Look;
  takenColours: Look['colour'][];
  onPick: (change: PickedLook) => void;
}) {
  const id = useId();
  const [shown, setShown] = useState<keyof Look>('colour');

  const moveOn = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = PARTS[(index + (STEPS[event.key] ?? 0) + PARTS.length) % PARTS.length];

    if (next !== undefined && next.part !== shown) {
      setShown(next.part);

      document.querySelector<HTMLElement>(`#${CSS.escape(`${id}-${next.part}`)}`)?.focus();
    }
  };

  return (
    <section aria-label="Ton personnage" className="flex flex-1 flex-col">
      <Panel className="flex flex-1 flex-col overflow-hidden">
        <div className="relative min-h-38 flex-1 border-b-3 bg-primary bg-spots text-primary-foreground short:min-h-36">
          <div className="absolute inset-x-0 bottom-0 h-1/5 border-t-3 bg-sun" />
          <CharacterDrawing look={look} className="absolute inset-x-0 bottom-3 h-5/6 w-full" />
        </div>
        <div role="tablist" aria-label="Ce que tu changes" className="flex gap-1 px-3 pt-3">
          {PARTS.map(({ part, title }, index) => (
            <Button
              key={part}
              id={`${id}-${part}`}
              role="tab"
              size="tab"
              variant="tab"
              aria-selected={part === shown}
              aria-controls={`${id}-options`}
              tabIndex={part === shown ? 0 : -1}
              onKeyDown={event => {
                moveOn(event, index);
              }}
              onClick={() => {
                setShown(part);
              }}
            >
              {title}
            </Button>
          ))}
        </div>
        <div
          id={`${id}-options`}
          role="tabpanel"
          aria-labelledby={`${id}-${shown}`}
          className={cn('grid min-h-34 content-center gap-2 p-3 pb-4', COLUMNS[shown])}
        >
          {shown === 'colour' &&
            colours.options.map(colour => (
              <Option
                key={colour}
                name={COLOURS[colour].name}
                isPicked={colour === look.colour}
                isTaken={takenColours.includes(colour)}
                onPick={() => {
                  onPick({ colour });
                }}
              >
                <svg aria-hidden viewBox="0 0 2 2" className="size-7 group-disabled:opacity-30">
                  <circle
                    cx={1}
                    cy={1}
                    r={0.95}
                    fill={COLOURS[colour].paint}
                    stroke={INK}
                    strokeWidth={0.1}
                  />
                </svg>
              </Option>
            ))}
          {shown === 'hat' &&
            hats.options.map(hat => (
              <Option
                key={hat}
                name={HATS[hat].name}
                isPicked={hat === look.hat}
                onPick={() => {
                  onPick({ hat });
                }}
              >
                <HatDrawing hat={hat} />
              </Option>
            ))}
          {shown === 'face' &&
            faces.options.map(face => (
              <Option
                key={face}
                name={FACES[face].name}
                isPicked={face === look.face}
                onPick={() => {
                  onPick({ face });
                }}
              >
                <FaceDrawing face={face} />
              </Option>
            ))}
        </div>
      </Panel>
    </section>
  );
}

function Option({
  name,
  isPicked,
  isTaken = false,
  onPick,
  children,
}: {
  name: string;
  isPicked: boolean;
  isTaken?: boolean;
  onPick: () => void;
  children: ReactNode;
}) {
  return (
    <Button
      variant="option"
      size="swatch"
      aria-label={isTaken ? `${name}, déjà pris` : name}
      aria-pressed={isPicked}
      className="group relative"
      disabled={isTaken}
      onClick={onPick}
    >
      {children}
      {isTaken && <X aria-hidden className="absolute size-9" />}
    </Button>
  );
}
