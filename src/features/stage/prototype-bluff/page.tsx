import { useNavigate } from '@tanstack/react-router';
import { useEffect, useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { CharacterDrawing } from '@/features/character/components/drawings';
import type { TvPlayer } from '@/features/game/lib/round-view';
import { RUN_TIME } from '@/features/game/lib/round-view';
import { typeset } from '@/features/game/lib/wording';
import { WORLDS } from '@/features/game/lib/worlds';
import { cn } from '@/lib/utils';

import {
  fallsOf,
  LABELS,
  letterOf,
  QUESTION,
  roundOf,
  signatureOf,
  trapOf,
  type Params,
  type Proposal,
} from './model';
import { BluffStage, type Step } from './stage';

const PAINTS = ['#ff5d4d', '#35b8ff', '#ffd23f', '#ff7ac0', '#b98aff'];

/** What a remote player has beside the stage: every proposal in full, then who wrote it as it falls. */
function RemoteList({
  proposals,
  step,
  fallen,
  named,
}: {
  proposals: Proposal[];
  step: Step;
  fallen: number[];
  named: number | null;
}) {
  return (
    <ol className="grid grid-cols-2 gap-1.5 flat:gap-1">
      {proposals.map((proposal, index) => {
        const isFallen = fallen.includes(index);
        const isTold = step === 'reveal' && proposal.isTrue;
        const isSigned = isTold || index === named || isFallen;

        return (
          <li
            key={proposal.text}
            className={cn(
              'flex min-h-11 items-center gap-2 rounded-xl border-2 bg-card px-2 py-1 text-card-foreground flat:min-h-10 flat:gap-1.5 flat:px-1.5 flat:py-0.5',
              isFallen && 'opacity-60',
              index === named && 'border-4 bg-sun',
              isTold && 'border-4 bg-success',
            )}
          >
            <span
              className="flex size-6 shrink-0 items-center justify-center rounded-md border-2 text-sm font-display text-card-foreground"
              style={{ backgroundColor: PAINTS[index % 5] }}
            >
              {letterOf(index)}
            </span>
            <span className="min-w-0 text-sm/tight font-semibold tracking-tight flat:text-xs/tight">
              <span className={cn(isFallen && 'line-through')}>{proposal.text}</span>
              {isSigned && (
                <span className="block text-xs font-bold flat:hidden">
                  {isTold ? 'La vérité !' : `par ${signatureOf(proposal)}`}
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Who lied, always at the same place. It stays until the next one. */
function Banner({
  proposal,
  players,
  isTv,
}: {
  proposal: Proposal;
  players: TvPlayer[];
  isTv: boolean;
}) {
  const author = players.find(({ name }) => name === proposal.author);

  return (
    <div
      key={proposal.text}
      className={cn(
        'pointer-events-none absolute left-1/2 z-20 flex w-max max-w-full -translate-x-1/2 items-center rounded-3xl bg-card font-display text-card-foreground duration-200 zoom-in-50 motion-safe:animate-in',
        isTv
          ? 'bottom-6 gap-5 border-4 px-8 py-2 text-5xl shadow-block'
          : 'bottom-1 gap-1.5 border-2 px-2 py-0.5 text-sm',
      )}
    >
      {author !== undefined && (
        <CharacterDrawing look={author.look} className={isTv ? 'h-24' : 'h-8'} />
      )}
      <span>
        <span className="text-primary">{signatureOf(proposal)}</span> {trapOf(proposal, players)}
      </span>
    </div>
  );
}

/** Every liar, in the order their blocks fell. They stay until the truth is told. */
function Portraits({
  proposals,
  players,
  fallen,
  isTv,
}: {
  proposals: Proposal[];
  players: TvPlayer[];
  fallen: number[];
  isTv: boolean;
}) {
  return (
    <ol
      className={cn(
        'pointer-events-none absolute left-1/2 z-20 flex w-max max-w-full -translate-x-1/2 justify-center',
        isTv ? 'bottom-4 gap-2' : 'bottom-1 gap-0.5',
      )}
    >
      {fallen.map(index => {
        const proposal = proposals[index];
        const author = players.find(({ name }) => name === proposal?.author);

        return (
          proposal !== undefined && (
            <li
              key={proposal.text}
              className={cn(
                'flex flex-col items-center rounded-2xl bg-card text-card-foreground duration-200 zoom-in-50 motion-safe:animate-in',
                isTv ? 'w-36 border-4 p-1 text-xl' : 'w-7 border text-xs',
                proposal.voters.length === 0 && 'opacity-60',
              )}
            >
              {author === undefined ? (
                <span className={isTv ? 'h-20 text-6xl' : 'h-6'}>?</span>
              ) : (
                <CharacterDrawing look={author.look} className={isTv ? 'h-20' : 'h-6'} />
              )}
              {isTv && (
                <span className="w-full truncate text-center font-bold">
                  {signatureOf(proposal)}
                </span>
              )}
              <span className="font-display text-primary">
                {proposal.voters.length > 0 ? `×${proposal.voters.length}` : '–'}
              </span>
            </li>
          )
        );
      })}
    </ol>
  );
}

const optionsOf = (labels: Record<string, string>) => Object.entries(labels);

function Select({
  name,
  value,
  options,
  onChange,
}: {
  name: string;
  value: string;
  options: [value: string, label: string][];
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex items-center gap-1 text-sm font-semibold">
      {name}
      <select
        value={value}
        className="rounded-md border-2 bg-white px-1 py-0.5 text-black"
        onChange={event => {
          onChange(event.target.value);
        }}
      >
        {options.map(([option, label]) => (
          <option key={option} value={option}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}

/** PROTOTYPE, never merged (#130): the vote of a bluff with up to 13 blocks. */
export function BluffPrototype({ params }: { params: Params }) {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('question');

  const [events, setEvents] = useState<{ fallen: number[]; named: number | null }>({
    fallen: [],
    named: null,
  });

  const [last, setLast] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const { proposals, players } = useMemo(() => roundOf(params), [params]);

  const { falls, toldAt } = useMemo(
    () => fallsOf(proposals, params.rythme),
    [proposals, params.rythme],
  );

  useEffect(() => {
    if (run === 0) {
      return;
    }

    const start = RUN_TIME + 800;
    const later = (action: () => void, at: number) => setTimeout(action, at);

    const timers = [
      later(() => {
        setStep('run');
      }, 50),
      later(() => {
        setStep('fall');
      }, start),
      ...falls.flatMap(({ index, namedAt, fallsAt }) => [
        ...(namedAt === null
          ? []
          : [
              later(
                () => {
                  setEvents(now => ({ ...now, named: index }));

                  setLast(index);
                },
                start + namedAt * 1000,
              ),
            ]),
        later(
          () => {
            setEvents(now => ({ named: null, fallen: [...now.fallen, index] }));
          },
          start + (fallsAt + 0.3) * 1000,
        ),
      ]),
      later(
        () => {
          setStep('reveal');
        },
        start + toldAt * 1000,
      ),
    ];

    return () => {
      for (const timer of timers) {
        clearTimeout(timer);
      }
    };
  }, [run, falls, toldAt]);

  const replay = () => {
    setStep('question');

    setEvents({ fallen: [], named: null });

    setLast(null);

    setRun(run + 1);
  };

  const change = (next: Partial<Record<keyof Params, unknown>>) => {
    setStep('question');

    setEvents({ fallen: [], named: null });

    setLast(null);

    setRun(0);

    void navigate({ to: '/prototype/bluff', search: { ...params, ...next } as Params });
  };

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (event.key === ' ') {
        event.preventDefault();

        replay();
      }

      if (event.key === 'h') {
        change({ nu: !params.nu });
      }

      const turn = { ArrowLeft: -1, ArrowRight: 1 }[event.key];

      if (turn !== undefined && !(event.target instanceof HTMLSelectElement)) {
        const keys = Object.keys(LABELS.disposition);
        const at = keys.indexOf(params.disposition);

        change({ disposition: keys[(at + turn + keys.length) % keys.length] });
      }
    };

    addEventListener('keydown', press);

    return () => {
      removeEventListener('keydown', press);
    };
  });

  const isTv = params.ecran === 'tv';

  const told = step === 'fall' && last !== null ? proposals[last] : undefined;

  const stage = (
    <>
      {params.nom === 'portraits' && step === 'fall' && (
        <Portraits proposals={proposals} players={players} fallen={events.fallen} isTv={isTv} />
      )}
      {params.nom === 'bandeau' && told !== undefined && (
        <Banner key={told.text} proposal={told} players={players} isTv={isTv} />
      )}
      <BluffStage
        key={`${JSON.stringify(params)} ${Math.max(1, run)}`}
        params={params}
        step={step}
        proposals={proposals}
        players={players}
      />
    </>
  );

  return (
    <main
      data-step={step}
      data-screen={isTv ? 'tv' : 'remote'}
      className={cn(
        'relative flex min-h-dvh flex-col',
        isTv ? 'h-dvh' : 'landscape:h-dvh landscape:flex-row landscape:items-center',
      )}
    >
      {isTv ? (
        <section className="relative min-h-0 flex-1">
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-between p-8 pt-4 text-center">
            <div className="rounded-3xl border-4 bg-card px-10 py-3 shadow-block">
              <p className="text-2xl font-semibold text-muted-foreground">
                Question 4 / 10 · Bluff
              </p>
              <h2 className={cn('font-display', step === 'question' ? 'text-4xl' : 'text-3xl')}>
                {typeset(QUESTION)}
              </h2>
            </div>
            {step === 'reveal' && (
              <div className="rounded-3xl border-4 bg-success px-10 py-4 text-success-foreground shadow-block">
                <p className="text-5xl font-display">Une vague de mélasse</p>
                <p className="mt-2 text-3xl font-medium">
                  Une cuve de 8 700 m³ a cédé : la vague avançait à 56 km/h.
                </p>
              </div>
            )}
          </div>
          {stage}
        </section>
      ) : (
        <>
          <section className="relative aspect-video w-full border-b-3 landscape:min-w-0 landscape:flex-1 landscape:border-y-3">
            {stage}
          </section>
          <section className="flex flex-1 flex-col gap-2 p-3 landscape:h-full landscape:w-96 landscape:flex-none landscape:overflow-y-auto landscape:border-l-3 flat:gap-1.5 flat:p-2">
            <h1 className="text-lg/tight font-display text-balance flat:text-base/tight">
              {typeset(QUESTION)}
            </h1>
            <RemoteList proposals={proposals} step={step} {...events} />
          </section>
        </>
      )}
      {!params.nu && (
        <div className="fixed bottom-2 left-1/2 z-50 flex w-max max-w-full -translate-x-1/2 flex-wrap items-center justify-center gap-2 rounded-2xl bg-black/85 px-3 py-2 text-white">
          <Button onClick={replay}>▶ Jouer (espace)</Button>
          <Select
            name="Disposition ←→"
            value={params.disposition}
            options={optionsOf(LABELS.disposition)}
            onChange={disposition => {
              change({ disposition });
            }}
          />
          <Select
            name="Caméra"
            value={params.camera}
            options={optionsOf(LABELS.camera)}
            onChange={camera => {
              change({ camera });
            }}
          />
          <Select
            name="Rythme"
            value={params.rythme}
            options={optionsOf(LABELS.rythme)}
            onChange={rythme => {
              change({ rythme });
            }}
          />
          <Select
            name="Nom"
            value={params.nom}
            options={optionsOf(LABELS.nom)}
            onChange={nom => {
              change({ nom });
            }}
          />
          <Select
            name="Blocs"
            value={String(params.blocs)}
            options={['4', '8', '13'].map(count => [count, count])}
            onChange={blocs => {
              change({ blocs: Number(blocs) });
            }}
          />
          <Select
            name="Joueurs"
            value={String(params.joueurs)}
            options={['2', '6', '12'].map(count => [count, count])}
            onChange={joueurs => {
              change({ joueurs: Number(joueurs) });
            }}
          />
          <Select
            name="Cas"
            value={params.cas}
            options={optionsOf(LABELS.cas)}
            onChange={cas => {
              change({ cas });
            }}
          />
          <Select
            name="Monde"
            value={params.monde}
            options={WORLDS.map(world => [world, world])}
            onChange={monde => {
              change({ monde });
            }}
          />
          <Select
            name="Écran"
            value={params.ecran}
            options={[
              ['tv', 'TV'],
              ['distance', 'À distance'],
            ]}
            onChange={ecran => {
              change({ ecran });
            }}
          />
          <span className="text-sm">
            {step} · chutes : {toldAt.toFixed(1)} s · H cache la barre
          </span>
        </div>
      )}
    </main>
  );
}
