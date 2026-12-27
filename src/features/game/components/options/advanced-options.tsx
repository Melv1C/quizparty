import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import type { ClientMessage } from '@/features/game/lib/messages';
import { DIFFICULTIES, type Difficulty } from '@/features/game/lib/options/difficulty';
import {
  DEFAULT_SETTINGS,
  PACES,
  type Pace,
  type Settings,
} from '@/features/game/lib/options/settings';
import { THEMES, TYPES, type Option } from '@/features/game/lib/options/themes-and-types';
import { cn } from '@/lib/utils';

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

const TYPE_NAMES: Record<(typeof TYPES)[number], string> = {
  choice: 'Choix',
  number: 'Nombre',
  text: 'Texte',
};

const show = (options: HTMLElement | null) => {
  options?.scrollIntoView({ block: 'nearest' });
};

const changesOf = ({ pace, difficulty, off }: Settings) => {
  const themesLeft = THEMES.filter(theme => !off.includes(theme)).length;
  const typesOff = TYPES.filter(type => off.includes(type)).map(type => TYPE_NAMES[type]);

  return [
    themesLeft < THEMES.length && `${themesLeft} ${themesLeft > 1 ? 'thèmes' : 'thème'}`,
    typesOff.length > 0 && `sans ${typesOff.join(' ni ')}`,
    difficulty !== DEFAULT_SETTINGS.difficulty && DIFFICULTY_NAMES[difficulty],
    pace !== DEFAULT_SETTINGS.pace && PACE_NAMES[pace],
  ]
    .filter(change => change !== false)
    .join(' · ');
};

/** The settings that most games leave alone, in a block to open. While it is folded, it tells what the captain changed. */
export function AdvancedOptions({
  settings,
  onSend,
}: {
  settings: Settings;
  onSend: (message: ClientMessage) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="-mx-3 -mb-1">
      <Button
        size="fold"
        variant="ghost"
        aria-expanded={isOpen}
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        <span className="shrink-0">Options avancées</span>{' '}
        <span className="ml-auto text-right text-sm">{!isOpen && changesOf(settings)}</span>
        <ChevronDown aria-hidden className={cn(isOpen && 'rotate-180')} />
      </Button>
      {isOpen && (
        <div ref={show} className="mt-3 flex scroll-mt-14 flex-col gap-5 px-3 pb-1">
          <Switches off={settings.off} onSend={onSend} />
          <fieldset>
            <legend className="mb-2 font-semibold">Difficulté</legend>
            <div className="flex gap-2">
              {DIFFICULTIES.map(option => (
                <Button
                  key={option}
                  variant="option"
                  className="grow px-0"
                  aria-pressed={option === settings.difficulty}
                  onClick={() => {
                    onSend({ type: 'settings', change: { difficulty: option } });
                  }}
                >
                  {DIFFICULTY_NAMES[option]}
                </Button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-semibold">Temps de réponse</legend>
            <div className="grid grid-cols-3 gap-2">
              {PACES.map(option => (
                <Button
                  key={option}
                  variant="option"
                  aria-pressed={option === settings.pace}
                  onClick={() => {
                    onSend({ type: 'settings', change: { pace: option } });
                  }}
                >
                  {PACE_NAMES[option]}
                </Button>
              ))}
            </div>
          </fieldset>
        </div>
      )}
    </div>
  );
}

function Switches({ off, onSend }: { off: Option[]; onSend: (message: ClientMessage) => void }) {
  const hasTheme = THEMES.some(theme => !off.includes(theme));
  const typesOn = TYPES.filter(type => !off.includes(type));

  const switchOne = (option: Option) => {
    onSend({ type: 'switch', options: [option], isOn: off.includes(option) });
  };

  return (
    <>
      <fieldset aria-label="Thèmes">
        <div className="mb-2 flex items-center justify-between">
          <p className="font-semibold">Thèmes</p>
          <Button
            variant="ghost"
            className="-my-2 -mr-3 px-3"
            onClick={() => {
              onSend({ type: 'switch', options: [...THEMES], isOn: !hasTheme });
            }}
          >
            {hasTheme ? 'Tout enlever' : 'Tout remettre'}
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {THEMES.map(theme => (
            <Button
              key={theme}
              size="theme"
              variant="option"
              aria-pressed={!off.includes(theme)}
              onClick={() => {
                switchOne(theme);
              }}
            >
              {theme}
            </Button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 font-semibold">Types de question</legend>
        <div className="grid grid-cols-3 gap-2">
          {TYPES.map(type => (
            <Button
              key={type}
              variant="option"
              disabled={typesOn.length === 1 && typesOn.includes(type)}
              aria-pressed={typesOn.includes(type)}
              onClick={() => {
                switchOne(type);
              }}
            >
              {TYPE_NAMES[type]}
            </Button>
          ))}
        </div>
      </fieldset>
    </>
  );
}
