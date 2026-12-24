import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { COLOURS, FACES } from '@/features/character/lib/drawing';
import { HATS } from '@/features/character/lib/hats';
import { lookSchema, type Look, type PickedLook } from '@/features/character/lib/look';
import { INK } from '@/lib/paint';
import { cn } from '@/lib/utils';

import { CharacterDrawing, FaceDrawing, HatDrawing } from './drawings';

const { colour: colours, hat: hats, face: faces } = lookSchema.shape;

/** How a player makes their character theirs. */
export function LookPicker({
  look,
  takenColours,
  onPick,
}: {
  look: Look;
  takenColours: Look['colour'][];
  onPick: (change: PickedLook) => void;
}) {
  return (
    <section aria-label="Ton personnage" className="flex flex-col items-center gap-5">
      <CharacterDrawing look={look} />
      <Options title="Couleur" columns="grid-cols-6">
        {colours.options.map(colour => (
          <Option
            key={colour}
            name={COLOURS[colour].name}
            isPicked={colour === look.colour}
            isTaken={takenColours.includes(colour)}
            onPick={() => {
              onPick({ colour });
            }}
          >
            <svg aria-hidden viewBox="0 0 2 2" className="size-9">
              <circle
                cx={1}
                cy={1}
                r={0.95}
                fill={COLOURS[colour].paint}
                stroke={INK}
                strokeWidth={0.06}
              />
            </svg>
          </Option>
        ))}
      </Options>
      <Options title="Chapeau" columns="grid-cols-4">
        {hats.options.map(hat => (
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
      </Options>
      <Options title="Visage" columns="grid-cols-6">
        {faces.options.map(face => (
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
      </Options>
    </section>
  );
}

function Options({
  title,
  columns,
  children,
}: {
  title: string;
  columns: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="w-full">
      <legend className="mx-auto mb-2 font-semibold">{title}</legend>
      <div className={cn('grid gap-2', columns)}>{children}</div>
    </fieldset>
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
      variant="swatch"
      size="swatch"
      aria-label={isTaken ? `${name}, déjà pris` : name}
      aria-pressed={isPicked}
      disabled={isTaken}
      onClick={onPick}
    >
      {children}
    </Button>
  );
}
