// PROTOTYPE, throwaway. Three ways to react (`?variant=A|B|C`), with the TV and a phone side by side.
import { useEffect, useRef, useState } from 'react';

import { useArrows, useChannel } from './channel';
import {
  GESTURES_V3,
  gesturesOf,
  isReveal,
  linesOf,
  ME,
  moodOf,
  MOMENTS,
  openingOf,
  othersOf,
  pick,
  VARIANTS,
  WORDS,
  type Count,
  type Moment,
  type Scene,
  type Variant,
} from './fake-game';
import type { Ammo, Reaction } from './store';

const VARIANT_KEYS: Variant[] = ['V3', 'V2', 'A', 'B', 'C'];
const MOMENT_KEYS: Moment[] = ['lobby', 'right', 'wrong', 'text', 'ranking', 'podium'];

const RUN = 3600;

const randomReaction = (scene: Scene): Reaction => {
  const { variant, count } = scene;
  const names = othersOf(count).map(({ name }) => name);
  const from = pick(names) ?? ME;
  const mood = moodOf(from, scene);

  if (variant === 'V3' && Math.random() < 0.5) {
    return { kind: 'gesture', from, gesture: pick(GESTURES_V3) ?? 'dance' };
  }

  if (variant === 'A' || (variant === 'V2' && Math.random() < 0.5)) {
    const gesture = pick(gesturesOf(mood)) ?? 'dance';
    const text = pick(WORDS[mood][gesture]);

    return variant === 'V2' && text !== undefined
      ? { kind: 'gesture', from, gesture, text }
      : { kind: 'gesture', from, gesture };
  }

  if (variant === 'C' || variant === 'V3') {
    return { kind: 'say', from, text: pick(linesOf(from, scene)) ?? '' };
  }

  return {
    kind: 'throw',
    from,
    to: pick([ME, ME, ...names].filter(name => name !== from)) ?? ME,
    ammo: pick<Ammo>(['tomato', 'tomato', 'pie', 'heart']) ?? 'tomato',
  };
};

export function Host({
  variant,
  moment,
  count,
  isCaptain,
  onChange,
}: {
  variant: Variant;
  moment: Moment;
  count: Count;
  isCaptain: boolean;
  onChange: (next: {
    variant?: Variant;
    moment?: Moment;
    players?: Count;
    captain?: boolean;
  }) => void;
}) {
  const [channel] = useState(() => `reactions-${Math.random().toString(36).slice(2)}`);
  const [areBotsOn, setAreBotsOn] = useState(true);
  const [replay, setReplay] = useState(0);
  const [ranFor, setRanFor] = useState('');
  const run = `${moment} ${replay}`;
  const isRunning = isReveal(moment) && ranFor !== run;
  const scene: Scene = { variant, moment, count, isCaptain, isRunning };
  const sceneRef = useRef(scene);

  const flip = (by: number) => {
    const index = VARIANT_KEYS.indexOf(variant) + by + VARIANT_KEYS.length;

    onChange({ variant: VARIANT_KEYS[index % VARIANT_KEYS.length] ?? 'V3' });
  };

  const send = useChannel(channel, signal => {
    if (signal.type === 'ready') {
      send({ type: 'scene', scene: sceneRef.current });
    } else if (signal.type === 'flip') {
      flip(signal.by);
    }
  });

  useArrows(flip);

  useEffect(() => {
    const running = setTimeout(() => {
      setRanFor(run);
    }, RUN);

    return () => {
      clearTimeout(running);
    };
  }, [run]);

  useEffect(() => {
    sceneRef.current = { variant, moment, count, isCaptain, isRunning };

    send({ type: 'scene', scene: sceneRef.current });
  }, [variant, moment, count, isCaptain, isRunning, send]);

  useEffect(() => {
    if (!areBotsOn || isRunning) {
      return;
    }

    let timer: ReturnType<typeof setTimeout>;

    const next = () => {
      timer = setTimeout(
        () => {
          send({ type: 'react', reaction: randomReaction(sceneRef.current) });

          next();
        },
        (700 + Math.random() * 1100) * (6 / count),
      );
    };

    timer = setTimeout(next, openingOf(moment));

    return () => {
      clearTimeout(timer);
    };
  }, [areBotsOn, isRunning, variant, moment, count, send]);

  const frame = (screen: 'tv' | 'phone') =>
    `/prototype/reactions?${new URLSearchParams({ screen, channel }).toString()}`;

  const chip = (isOn: boolean) => ({
    padding: '6px 12px',
    borderRadius: 999,
    fontWeight: 600,
    fontSize: 14,
    cursor: 'pointer',
    whiteSpace: 'nowrap' as const,
    background: isOn ? '#ffffff' : 'transparent',
    color: isOn ? '#111111' : '#ffffff',
  });

  return (
    <div
      style={{
        background: '#3a3a42',
        height: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
        padding: 16,
      }}
    >
      <div
        style={{
          flex: 1,
          minHeight: 0,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
        }}
      >
        <iframe
          title="La télé"
          src={frame('tv')}
          style={{
            flex: '0 1 1500px',
            minWidth: 0,
            maxHeight: '100%',
            aspectRatio: '16 / 9',
            border: '10px solid #111',
            borderRadius: 14,
          }}
        />
        <iframe
          title="Ton téléphone"
          src={frame('phone')}
          style={{
            flex: '0 0 380px',
            height: '100%',
            maxHeight: 780,
            border: '10px solid #111',
            borderRadius: 40,
          }}
        />
      </div>
      <nav
        aria-label="Prototype"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 6,
          padding: '6px 10px',
          borderRadius: 28,
          background: '#111111',
          color: '#ffffff',
          boxShadow: '0 4px 16px #0006',
        }}
      >
        <button
          type="button"
          aria-label="Variante précédente"
          style={chip(false)}
          onClick={() => {
            flip(-1);
          }}
        >
          ←
        </button>
        <strong style={{ minWidth: 120, textAlign: 'center' }}>
          {variant} ({VARIANTS[variant]})
        </strong>
        <button
          type="button"
          aria-label="Variante suivante"
          style={chip(false)}
          onClick={() => {
            flip(1);
          }}
        >
          →
        </button>
        <span style={{ opacity: 0.4 }}>|</span>
        {MOMENT_KEYS.map(key => (
          <button
            key={key}
            type="button"
            aria-pressed={key === moment}
            style={chip(key === moment)}
            onClick={() => {
              setReplay(count => count + 1);

              onChange({ moment: key });
            }}
          >
            {MOMENTS[key]}
          </button>
        ))}
        <span style={{ opacity: 0.4 }}>|</span>
        <button
          type="button"
          aria-pressed={count === 12}
          style={chip(count === 12)}
          onClick={() => {
            onChange({ players: count === 12 ? 6 : 12 });
          }}
        >
          12 joueurs
        </button>
        <button
          type="button"
          aria-pressed={isCaptain}
          style={chip(isCaptain)}
          onClick={() => {
            onChange({ captain: !isCaptain });
          }}
        >
          Capitaine
        </button>
        <button
          type="button"
          aria-pressed={areBotsOn}
          style={chip(areBotsOn)}
          onClick={() => {
            setAreBotsOn(!areBotsOn);
          }}
        >
          Les autres réagissent
        </button>
      </nav>
    </div>
  );
}
