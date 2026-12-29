import { ChevronDown, RotateCcw } from 'lucide-react';
import { useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { LENGTHS, type Length } from '@/features/game/lib/limits';
import type { ClientMessage } from '@/features/game/lib/messages';
import { DIFFICULTIES, type Difficulty } from '@/features/game/lib/options/difficulty';
import { PACES, TIMES, type Pace } from '@/features/game/lib/options/pace';
import { DEFAULT_SETTINGS, type Settings } from '@/features/game/lib/options/settings';
import { OPTIONS, THEMES, TYPES, type Option } from '@/features/game/lib/options/themes-and-types';
import { showNearest } from '@/lib/scroll';
import { cn } from '@/lib/utils';

import { OptionGroup } from './option-group';
import { Segments } from './segments';
import { Switches } from './switches';

const PACE_NAMES: Record<Pace, string> = {
  fast: 'Rapide',
  normal: 'Normal',
  relaxed: 'Détendu',
};

const DIFFICULTY_NAMES: Record<Difficulty, string> = {
  mixed: 'Mélange',
  easy: 'Facile',
  medium: 'Moyen',
  hard: 'Difficile',
};

const DIFFICULTY_HINTS: Record<Difficulty, string> = {
  mixed: 'Tous les niveaux, au hasard.',
  easy: 'Surtout des questions faciles.',
  medium: 'Surtout des questions moyennes.',
  hard: 'Surtout des questions difficiles.',
};

const TYPE_NAMES: Record<(typeof TYPES)[number], string> = {
  choice: 'Choix',
  number: 'Nombre',
  text: 'Texte',
  bluff: 'Bluff',
};

const { off: turnOff, ...DEFAULTS } = DEFAULT_SETTINGS;

const paceHintOf = (pace: Pace) => {
  const { choice, text } = TIMES[pace];

  return `${choice / 1000} s pour choisir, ${text / 1000} s pour écrire.`;
};

const leftOf = (options: readonly Option[], off: Option[]) =>
  options.filter(option => !off.includes(option)).length;

const typesHintOf = (pace: Pace, off: Option[]) => {
  if (leftOf(TYPES, off) === 1) {
    return 'Garde au moins un type.';
  }

  const { bluff, vote } = TIMES[pace];

  return off.includes('bluff')
    ? 'Nombre et Texte s’écrivent au clavier.'
    : `Bluff : ${bluff / 1000} s pour mentir, ${vote / 1000} s pour voter.`;
};

const themesHintOf = (lengths: readonly Length[]) => {
  const longest = lengths.at(-1);

  if (longest === undefined) {
    return (
      <strong className="font-semibold text-destructive">Pas assez de questions pour jouer.</strong>
    );
  }

  return longest === LENGTHS.at(-1) ? (
    'Touche pour enlever ou remettre.'
  ) : (
    <strong className="font-semibold text-card-foreground">{longest} questions au maximum.</strong>
  );
};

const changesOf = ({ pace, difficulty, off }: Settings) => {
  const themesLeft = leftOf(THEMES, off);

  const typesOff = TYPES.filter(type => type !== 'bluff' && off.includes(type)).map(
    type => TYPE_NAMES[type],
  );

  const changes = {
    difficulty: [difficulty !== DEFAULT_SETTINGS.difficulty && DIFFICULTY_NAMES[difficulty]],
    pace: [pace !== DEFAULT_SETTINGS.pace && PACE_NAMES[pace]],
    off: [
      !off.includes('bluff') && `avec ${TYPE_NAMES.bluff}`,
      typesOff.length > 0 && `sans ${typesOff.join(' ni ')}`,
      themesLeft < THEMES.length &&
        `${themesLeft || 'aucun'}\u{A0}${themesLeft > 1 ? 'thèmes' : 'thème'}`,
    ],
  } satisfies Record<keyof Settings, (string | false)[]>;

  return Object.values(changes)
    .flat()
    .filter(change => change !== false)
    .join('\u{A0}· ');
};

interface OptionsProps {
  settings: Settings;
  /** The lengths that the themes and the types can fill */
  lengths: readonly Length[];
  onSend: (message: ClientMessage) => void;
}

/** The settings that most games leave alone, in a block to open. While it is folded, it tells what the captain changed. */
export function AdvancedOptions({ settings, lengths, onSend }: OptionsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const foldRef = useRef<HTMLButtonElement>(null);

  const changes = changesOf(settings);

  return (
    <div className="-mx-3 -mb-1">
      <Button
        ref={foldRef}
        size="fold"
        variant="ghost"
        aria-expanded={isOpen}
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        <span>
          Options avancées{' '}
          {!isOpen && changes !== '' && (
            <span className="block text-sm text-muted-foreground first-letter:uppercase">
              {changes}
            </span>
          )}
        </span>
        <ChevronDown aria-hidden className={cn(isOpen && 'rotate-180')} />
      </Button>
      {isOpen && (
        <div ref={showNearest} className="mt-3 flex scroll-mt-14 flex-col gap-5 px-3 pb-1">
          <Options settings={settings} lengths={lengths} onSend={onSend} />
          {changes !== '' && (
            <Button
              variant="ghost"
              className="-my-2 self-center"
              onClick={() => {
                onSend({
                  type: 'settings',
                  change: {
                    ...DEFAULTS,
                    turnOn: OPTIONS.filter(option => !turnOff.includes(option)),
                    turnOff,
                  },
                });

                foldRef.current?.focus({ preventScroll: true });
              }}
            >
              <RotateCcw aria-hidden />
              Réinitialiser les options
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

function Options({ settings: { pace, difficulty, off }, lengths, onSend }: OptionsProps) {
  const themesLeft = leftOf(THEMES, off);
  const isLastType = leftOf(TYPES, off) === 1;

  const switchOne = (option: Option) => {
    onSend({
      type: 'settings',
      change: off.includes(option) ? { turnOn: [option] } : { turnOff: [option] },
    });
  };

  return (
    <>
      <OptionGroup name="Difficulté" hint={DIFFICULTY_HINTS[difficulty]}>
        <Segments
          names={DIFFICULTY_NAMES}
          options={DIFFICULTIES}
          picked={difficulty}
          onPick={picked => {
            onSend({ type: 'settings', change: { difficulty: picked } });
          }}
        />
      </OptionGroup>
      <OptionGroup name="Temps de réponse" hint={paceHintOf(pace)}>
        <Segments
          names={PACE_NAMES}
          options={PACES}
          picked={pace}
          onPick={picked => {
            onSend({ type: 'settings', change: { pace: picked } });
          }}
        />
      </OptionGroup>
      <OptionGroup name="Types de question" hint={typesHintOf(pace, off)}>
        <Switches
          options={TYPES}
          names={TYPE_NAMES}
          off={off}
          isLocked={isLastType}
          className="flex-nowrap *:grow *:px-1"
          onSwitch={switchOne}
        />
      </OptionGroup>
      <OptionGroup
        name="Thèmes"
        count={`${themesLeft} sur ${THEMES.length}`}
        hint={themesHintOf(lengths)}
        action={
          <Button
            variant="ghost"
            className="relative -my-2 -mr-3 px-3"
            onClick={() => {
              onSend({
                type: 'settings',
                change: themesLeft > 0 ? { turnOff: [...THEMES] } : { turnOn: [...THEMES] },
              });
            }}
          >
            {themesLeft > 0 ? 'Tout enlever' : 'Tout remettre'}
          </Button>
        }
      >
        <Switches options={THEMES} off={off} onSwitch={switchOne} />
      </OptionGroup>
    </>
  );
}
