// PROTOTYPE, throwaway. A made-up game, at the moments when the phones have nothing to do.
import type { Look } from '@/features/character/lib/look';
import type { RoundView, TvPlayer } from '@/features/game/lib/round-view';

import type { EarlyGesture, Gesture, Reaction } from './store';

export const MOMENTS = {
  lobby: 'Salon',
  right: 'Tu as juste',
  wrong: 'Tu tombes',
  text: 'Réponse libre',
  ranking: 'Classement',
  podium: 'Podium',
};

export type Moment = keyof typeof MOMENTS;

export const VARIANTS = {
  V3: 'Gestes et répliques',
  V2: 'Fusion',
  A: 'Gestes',
  B: 'Lancers',
  C: 'Répliques',
};

export type Variant = keyof typeof VARIANTS;

export const COUNTS = [6, 12] as const;

export type Count = (typeof COUNTS)[number];

export const ME = 'Nora';

/** The time for everyone to see the result, or the winner land, before the phones can react. */
export const openingOf = (moment: Moment) =>
  ({ lobby: 0, right: 2500, wrong: 2500, text: 2500, ranking: 0, podium: 5500 })[moment];

export interface Scene {
  variant: Variant;
  moment: Moment;
  count: Count;
  isCaptain: boolean;
  isRunning: boolean;
}

export type Signal =
  | { type: 'ready' }
  | { type: 'scene'; scene: Scene }
  | { type: 'react'; reaction: Reaction }
  | { type: 'flip'; by: number };

export const isReveal = (moment: Moment) =>
  moment === 'right' || moment === 'wrong' || moment === 'text';

const look = (colour: Look['colour'], hat: Look['hat'], face: Look['face']) =>
  ({ colour, hat, face }) satisfies Look;

export const MY_LOOK = look('pink', 'party', 'happy');

const CAST = [
  { name: ME, look: MY_LOOK, before: 310, choice: 0, text: 'Le tatoo' },
  { name: 'Tom', look: look('blue', 'cap', 'cool'), before: 420, choice: 0, text: 'Le koala' },
  { name: 'Jade', look: look('green', 'crown', 'winking'), before: 385, choice: 1, text: 'Wombat' },
  { name: 'Hugo', look: look('orange', 'viking', 'grumpy'), before: 260, choice: 3, text: 'Moi' },
  {
    name: 'Lina',
    look: look('purple', 'chef', 'laughing'),
    before: 345,
    choice: 1,
    text: 'Le wombat',
  },
  {
    name: 'Sam',
    look: look('cyan', 'cowboy', 'surprised'),
    before: 190,
    choice: 2,
    text: 'Tetris',
  },
  { name: 'Inès', look: look('red', 'beanie', 'happy'), before: 405, choice: 1, text: 'Wombat' },
  { name: 'Maxime', look: look('yellow', 'top', 'cool'), before: 275, choice: 0, text: 'Un âne' },
  { name: 'Zoé', look: look('lime', 'crown', 'laughing'), before: 330, choice: 1, text: 'Vombat' },
  {
    name: 'Bastien',
    look: look('navy', 'cap', 'winking'),
    before: 150,
    choice: 3,
    text: 'Le cube',
  },
  {
    name: 'Chloé',
    look: look('brown', 'chef', 'surprised'),
    before: 295,
    choice: 1,
    text: 'Wombat',
  },
  {
    name: 'Alexandre',
    look: look('white', 'viking', 'grumpy'),
    before: 225,
    choice: 2,
    text: 'Ours',
  },
];

export const othersOf = (count: Count) => CAST.slice(1, count);

const isRightAt = ({ name, choice }: { name: string; choice: number }, moment: Moment) =>
  name === ME ? moment !== 'wrong' && moment !== 'text' : choice === 1;

export const playersAt = ({ moment, count, isRunning }: Scene): TvPlayer[] => {
  const isLobby = moment === 'lobby';

  const scored = CAST.slice(0, count).map((player, index) => {
    const isRight = isRightAt(player, moment);
    const gain = isRight && !isLobby ? 118 + ((index * 7) % 30) : 0;
    const choice = isRight ? 1 : player.choice;

    return {
      ...player,
      gain,
      answer: moment === 'text' ? player.text : choice,
      points: isLobby ? 0 : player.before + gain,
    };
  });

  const placeOf = (points: number, all: number[]) => all.filter(other => other > points).length + 1;

  return scored.map(({ name, look: worn, before, gain, answer, points }) => {
    const place = placeOf(
      points,
      scored.map(other => other.points),
    );

    const placeBefore = placeOf(
      before,
      scored.map(other => other.before),
    );

    return {
      name,
      look: worn,
      points,
      isConnected: true,
      isWaiting: false,
      hasAnswered: true,
      answer: isLobby ? null : answer,
      gain: isRunning ? 0 : gain,
      place,
      placeBefore,
      move: placeBefore - place,
    };
  });
};

export const roundAt = ({ moment, isRunning }: Scene): RoundView | null => {
  if (moment === 'lobby') {
    return null;
  }

  const settled = isReveal(moment) ? 'reveal' : moment === 'podium' ? 'podium' : 'ranking';

  const round = {
    step: isRunning ? 'run' : settled,
    text: 'Quel animal fait des crottes en forme de cube ?',
    timeLeft: 0,
    isPaused: false,
    funFact: isRunning ? null : 'Il les empile pour marquer son territoire.',
    position: 7,
    total: 15,
    isLast: false,
  } as const;

  return moment === 'text'
    ? { ...round, type: 'text', rightAnswer: isRunning ? null : 'Le wombat' }
    : {
        ...round,
        type: 'choice',
        choices: ['Le tatou', 'Le wombat', 'Le porc-épic', 'Le kangourou'],
        rightAnswer: isRunning ? null : 1,
      };
};

/** What the captain can still accept. */
export const REFUSED = ['Vombat'];

export const LINES: Record<Moment, string[]> = {
  lobby: [
    'On commence ?',
    'Je vais gagner',
    'Chaud devant !',
    'Même pas peur',
    'Allez !',
    'Attendez-moi',
  ],
  right: ['Facile !', 'Trop fort', 'J’ai eu chaud', 'Bien joué', 'Au hasard !', 'Plouf !'],
  wrong: [
    'C’est truqué !',
    'Je le savais !',
    'N’importe quoi',
    'Revanche !',
    'Elle est bonne',
    'Aïe',
  ],
  text: [
    'C’est truqué !',
    'Je le savais !',
    'N’importe quoi',
    'Revanche !',
    'Elle est bonne',
    'Aïe',
  ],
  ranking: ['J’arrive !', 'Profite bien', 'Pas mal', 'C’est pas fini', 'Quel niveau', 'Oh non'],
  podium: ['Merci, merci', 'On refait !', 'Bravo !', 'J’étais fatigué', 'Volé !', 'Quel talent'],
};

type Mood = 'before' | 'happy' | 'sore';

/** How this player feels at this moment: it picks their gestures and their words. */
export const moodOf = (name: string, scene: Scene): Mood => {
  if (scene.moment === 'lobby') {
    return 'before';
  }

  const player = playersAt(scene).find(other => other.name === name);

  if (scene.moment === 'podium' || scene.moment === 'ranking') {
    return (player?.place ?? 99) <= 3 ? 'happy' : 'sore';
  }

  return (player?.gain ?? 0) > 0 ? 'happy' : 'sore';
};

/** The first gesture changes with the mood, the others never move. */
export const gesturesOf = (mood: Mood): EarlyGesture[] => [
  mood === 'sore' ? 'rage' : 'dance',
  'laugh',
  'tease',
  'clap',
];

export const WORDS: Record<Mood, Record<EarlyGesture, string[]>> = {
  before: {
    dance: ['On commence ?', 'Allez !', 'Chaud devant !'],
    laugh: ['Vos têtes !', 'Ça va être drôle'],
    tease: ['Je vais gagner', 'Même pas peur'],
    clap: ['Bienvenue !', 'Quelle équipe !'],
    rage: ['Alors ?!'],
  },
  happy: {
    dance: ['Trop fort !', 'Olé !', 'Et c’est qui ?'],
    laugh: ['Plouf !', 'Et ça coule…', 'Elle est bonne ?'],
    tease: ['Facile !', 'À plus tard !', 'Trop lents !'],
    clap: ['Bien joué !', 'Respect !'],
    rage: ['Alors ?!'],
  },
  sore: {
    dance: ['Même pas mal !'],
    laugh: ['J’ai dit quoi ?!', 'Elle est bonne !'],
    tease: ['Même pas mal !', 'Tricheurs !'],
    clap: ['Bravo, bravo…', 'Respect !'],
    rage: ['C’est truqué !', 'Je le savais !', 'Revanche !'],
  },
};

/** V3: always the same ones, always in the same place. */
export const GESTURES_V3: Gesture[] = ['dance', 'laugh', 'clap', 'rage', 'cry', 'wave'];

/** What a player can say at this moment: it depends on their own result. */
export const linesOf = (name: string, scene: Scene) =>
  isReveal(scene.moment)
    ? LINES[moodOf(name, scene) === 'happy' ? 'right' : 'wrong']
    : LINES[scene.moment];

export const pick = <Item>(items: readonly Item[]): Item | undefined =>
  items[Math.floor(Math.random() * items.length)];
