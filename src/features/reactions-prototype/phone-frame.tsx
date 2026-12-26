// PROTOTYPE, throwaway. Three ways to react from a phone, once the answer is given.
import { useEffect, useRef, useState, type ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { CharacterDrawing } from '@/features/character/components/drawings';
import { ordinalOf } from '@/features/game/lib/wording';
import { INK } from '@/lib/paint';

import { useArrows, useChannel } from './channel';
import { LINES, ME, MY_LOOK, othersOf, playersAt, type Scene } from './fake-game';
import { MergedPad } from './merged-pad';
import { SplitPad } from './split-pad';
import { FLIGHT_SECONDS, type Ammo, type EarlyGesture, type Reaction } from './store';

type Send = (reaction: Reaction) => void;

const COOLDOWN = 900;

export function PhoneFrame({ channel }: { channel: string }) {
  const [scene, setScene] = useState<Scene>();
  const [stains, setStains] = useState<{ id: number; ammo: Ammo; from: string }[]>([]);
  const nextIdRef = useRef(0);

  const post = useChannel(channel, signal => {
    if (signal.type === 'scene') {
      setScene(signal.scene);

      setStains([]);
    }

    if (signal.type === 'react' && signal.reaction.kind === 'throw' && signal.reaction.to === ME) {
      const { ammo, from } = signal.reaction;
      const id = nextIdRef.current++;

      setTimeout(() => {
        navigator.vibrate?.(ammo === 'heart' ? 40 : 150);

        setStains(current => [...current.slice(-2), { id, ammo, from }]);
      }, FLIGHT_SECONDS * 1000);

      setTimeout(() => {
        setStains(current => current.filter(stain => stain.id !== id));
      }, 3200);
    }
  });

  useEffect(() => {
    post({ type: 'ready' });
  }, [post]);

  useArrows(by => {
    post({ type: 'flip', by });
  });

  if (scene === undefined) {
    return null;
  }

  if (scene.isRunning) {
    return (
      <main className="flex min-h-dvh items-center justify-center px-6 text-center">
        <h1 className="text-4xl leading-none font-display">Regarde la télé !</h1>
      </main>
    );
  }

  const send: Send = reaction => {
    navigator.vibrate?.(20);

    post({ type: 'react', reaction });
  };

  if (scene.variant === 'V3') {
    return (
      <main className="mx-auto flex h-dvh max-w-sm flex-col overflow-hidden">
        <SplitPad key={scene.moment} scene={scene} summary={summaryOf(scene)} onReact={send} />
      </main>
    );
  }

  if (scene.variant === 'V2') {
    return (
      <main className="relative mx-auto flex h-dvh max-w-sm flex-col overflow-hidden">
        <MergedPad key={scene.moment} scene={scene} summary={summaryOf(scene)} onReact={send} />
        {stains.map(({ id, ammo, from }) => (
          <Stain key={id} id={id} ammo={ammo} from={from} />
        ))}
      </main>
    );
  }

  const Pad = { A: GesturePad, B: ThrowPad, C: LinePad }[scene.variant];

  return (
    <main className="relative mx-auto flex h-dvh max-w-sm flex-col overflow-hidden px-4 pt-6 pb-5">
      <Pad key={scene.variant} scene={scene} onReact={send} />
      {stains.map(({ id, ammo, from }) => (
        <Stain key={id} id={id} ammo={ammo} from={from} />
      ))}
    </main>
  );
}

const summaryOf = (scene: Scene) => {
  const me = playersAt(scene).find(({ name }) => name === ME)!;

  return {
    lobby: { title: `Bienvenue, ${ME} !`, detail: 'La partie commence bientôt.' },
    right: { title: `Bien joué ! +${me.gain}`, detail: `Tu as ${me.points} points.` },
    wrong: { title: 'Raté !', detail: `C’était le wombat. Tu as ${me.points} points.` },
    text: { title: 'Raté !', detail: `C’était le wombat. Tu as ${me.points} points.` },
    ranking: { title: `Tu es ${ordinalOf(me.place)}`, detail: `Tu as ${me.points} points.` },
    podium: { title: `Tu finis ${ordinalOf(me.place)} !`, detail: `Tu as ${me.points} points.` },
  }[scene.moment];
};

/** Its own rest, shown by the button that empties then fills again. */
const useCooldown = () => {
  const [isResting, setIsResting] = useState(false);

  return {
    isResting,
    rest: (time = COOLDOWN) => {
      setIsResting(true);

      setTimeout(() => {
        setIsResting(false);
      }, time);
    },
  };
};

// ---------------------------------------------------------------- A: my own character is the pad

const GESTURES: { gesture: Exclude<EarlyGesture, 'clap'>; label: string; frames: Keyframe[] }[] = [
  {
    gesture: 'dance',
    label: 'Danser',
    frames: [
      { transform: 'rotate(-14deg)' },
      { transform: 'rotate(14deg) translateY(-1rem)' },
      { transform: 'rotate(-14deg)' },
    ],
  },
  {
    gesture: 'laugh',
    label: 'Mort de rire',
    frames: [
      { transform: 'rotate(80deg)' },
      { transform: 'rotate(98deg)' },
      { transform: 'rotate(80deg)' },
    ],
  },
  {
    gesture: 'tease',
    label: 'Narguer',
    frames: [
      { transform: 'translateX(-0.9rem) rotate(8deg)' },
      { transform: 'translateX(0.9rem) rotate(-8deg)' },
      { transform: 'translateX(-0.9rem) rotate(8deg)' },
    ],
  },
  {
    gesture: 'rage',
    label: 'Rager',
    frames: [
      { transform: 'scale(1.18) translateX(-0.2rem)' },
      { transform: 'scale(1.18) translateX(0.2rem)' },
      { transform: 'scale(1.18) translateX(-0.2rem)' },
    ],
  },
];

const PLAYED_FACES = {
  dance: 'happy',
  laugh: 'laughing',
  tease: 'winking',
  rage: 'grumpy',
} as const;

function GesturePad({ scene, onReact }: { scene: Scene; onReact: Send }) {
  const { title, detail } = summaryOf(scene);
  const pictureRef = useRef<HTMLDivElement>(null);
  const [played, setPlayed] = useState<Exclude<EarlyGesture, 'clap'> | null>(null);
  const { isResting, rest } = useCooldown();

  return (
    <>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div ref={pictureRef} className="mb-5">
          <CharacterDrawing
            look={{
              ...MY_LOOK,
              face: played === null ? MY_LOOK.face : PLAYED_FACES[played],
              colour: played === 'rage' ? 'red' : MY_LOOK.colour,
            }}
          />
        </div>
        <h1 className="text-4xl leading-none font-display">{title}</h1>
        <p className="mt-2 text-muted-foreground">{detail}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {GESTURES.map(({ gesture, label, frames }) => (
          <Button
            key={gesture}
            variant="outline"
            size="choice"
            className="min-h-24 flex-col justify-center gap-1 text-center"
            disabled={isResting}
            onClick={() => {
              const quick = gesture === 'rage' ? 110 : gesture === 'laugh' ? 200 : 480;

              pictureRef.current?.animate(frames, {
                duration: quick,
                iterations: 2400 / quick,
                easing: 'ease-in-out',
              });

              setPlayed(gesture);

              setTimeout(() => {
                setPlayed(null);
              }, 2400);

              rest(2400);

              onReact({ kind: 'gesture', from: ME, gesture });
            }}
          >
            <span aria-hidden className="text-3xl leading-none">
              {{ dance: '🕺', laugh: '🤣', tease: '🍑', rage: '😡' }[gesture]}
            </span>
            {label}
          </Button>
        ))}
      </div>
    </>
  );
}

// ------------------------------------------------------------------------ B: my friends are the pad

const AMMO: { ammo: Ammo; icon: string; label: string }[] = [
  { ammo: 'tomato', icon: '🍅', label: 'Tomate' },
  { ammo: 'pie', icon: '🥧', label: 'Tarte' },
  { ammo: 'heart', icon: '💖', label: 'Cœur' },
];

function ThrowPad({ scene, onReact }: { scene: Scene; onReact: Send }) {
  const { title, detail } = summaryOf(scene);
  const [ammo, setAmmo] = useState<Ammo>('tomato');
  const icon = AMMO.find(other => other.ammo === ammo)?.icon;

  return (
    <>
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h1 className="text-2xl leading-none font-display">{title}</h1>
        <p className="text-right text-sm text-muted-foreground">{detail}</p>
      </div>
      <div className="mb-4 grid grid-cols-3 gap-2">
        {AMMO.map(({ ammo: other, icon: otherIcon, label }) => (
          <Button
            key={other}
            variant="swatch"
            size="swatch"
            aria-pressed={ammo === other}
            onClick={() => {
              setAmmo(other);
            }}
          >
            <span aria-hidden className="text-2xl">
              {otherIcon}
            </span>
            {label}
          </Button>
        ))}
      </div>
      <p className="mb-2 text-center font-semibold">Touche un ami pour viser</p>
      <div className="grid flex-1 grid-cols-2 gap-3">
        {othersOf(6).map(({ name, look }) => (
          <Target
            key={name}
            name={name}
            icon={icon}
            onThrow={() => {
              onReact({ kind: 'throw', from: ME, to: name, ammo });
            }}
          >
            <CharacterDrawing look={look} />
          </Target>
        ))}
      </div>
    </>
  );
}

function Target({
  name,
  icon,
  onThrow,
  children,
}: {
  name: string;
  icon: string | undefined;
  onThrow: () => void;
  children: ReactNode;
}) {
  const flyingRef = useRef<HTMLSpanElement>(null);
  const { isResting, rest } = useCooldown();

  return (
    <Button
      variant="outline"
      size="choice"
      className="relative min-h-0 flex-col justify-end gap-0 overflow-hidden p-2 text-center"
      disabled={isResting}
      onClick={() => {
        flyingRef.current?.animate(
          [
            { transform: 'translateY(7rem) scale(1.4)', opacity: 1 },
            { transform: 'translateY(-1rem) scale(1) rotate(300deg)', opacity: 1, offset: 0.7 },
            { transform: 'translateY(-1rem) scale(2.2) rotate(300deg)', opacity: 0 },
          ],
          { duration: 500, easing: 'ease-out' },
        );

        rest();

        onThrow();
      }}
    >
      <span className="flex min-h-0 flex-1 items-center justify-center [&>svg]:h-28! [&>svg]:w-auto!">
        {children}
      </span>
      <strong className="font-display">{name}</strong>
      <span
        ref={flyingRef}
        aria-hidden
        className="absolute inset-0 flex items-center justify-center text-5xl opacity-0"
      >
        {icon}
      </span>
    </Button>
  );
}

// ------------------------------------------------------------------------------ C: words are the pad

function LinePad({ scene, onReact }: { scene: Scene; onReact: Send }) {
  const { title, detail } = summaryOf(scene);
  const [said, setSaid] = useState<string | null>(null);
  const { isResting, rest } = useCooldown();

  return (
    <>
      <div className="flex flex-1 flex-col justify-center">
        <h1 className="text-4xl leading-none font-display">{title}</h1>
        <p className="mt-2 text-muted-foreground">{detail}</p>
        <div className="mt-6 flex items-end gap-3">
          <div className="shrink-0 [&>svg]:h-28">
            <CharacterDrawing look={MY_LOOK} />
          </div>
          <p
            className="mb-14 rounded-3xl rounded-bl-none border-2 bg-card px-4 py-3 text-xl font-display shadow-block"
            style={{ opacity: said === null ? 0.5 : 1 }}
          >
            {said ?? '…'}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {LINES[scene.moment].map(text => (
          <Button
            key={text}
            variant="outline"
            size="lg"
            className="grow rounded-full"
            disabled={isResting}
            onClick={() => {
              setSaid(text);

              rest(1500);

              onReact({ kind: 'say', from: ME, text });
            }}
          >
            {text}
          </Button>
        ))}
      </div>
    </>
  );
}

// ------------------------------------------------------------------------------- What I receive

const BLOB =
  'M100 22C122 4 142 26 138 44C160 34 186 52 172 74C196 84 192 118 166 118C178 144 150 164 130 150C126 176 92 184 84 158C62 174 34 156 44 132C16 134 6 100 30 88C10 66 36 40 58 50C56 26 84 8 100 22Z';

function Stain({ id, ammo, from }: { id: number; ammo: Ammo; from: string }) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    boxRef.current?.animate(
      [
        { transform: 'scale(0.2)', opacity: 1 },
        { transform: 'scale(1.15)', opacity: 1, offset: 0.05 },
        { transform: 'scale(1)', opacity: 1, offset: 0.1 },
        { transform: 'translateY(1.5rem)', opacity: 1, offset: 0.75 },
        { transform: 'translateY(4rem)', opacity: 0 },
      ],
      { duration: 2400, fill: 'forwards' },
    );
  }, []);

  return (
    <div
      ref={boxRef}
      className="pointer-events-none absolute w-64"
      style={{ left: `${5 + ((id * 37) % 30)}%`, top: `${8 + ((id * 23) % 40)}%` }}
    >
      <svg aria-hidden viewBox="0 0 200 190">
        <path
          d={BLOB}
          fill={{ tomato: '#e6332a', pie: '#fff6e5', heart: '#ff8fb5' }[ammo]}
          stroke={INK}
          strokeWidth={5}
        />
      </svg>
      <p className="absolute inset-0 flex items-center justify-center text-center text-2xl font-display">
        {ammo === 'heart' ? `${from} t’aime` : `${from} !`}
      </p>
    </div>
  );
}
