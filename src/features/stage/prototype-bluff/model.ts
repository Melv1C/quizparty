import * as z from 'zod';

import type { TvPlayer } from '@/features/game/lib/round-view';
import { WORLDS } from '@/features/game/lib/worlds';
import { scatter } from '@/features/stage/lib/scatter';

/**
 * PROTOTYPE, never merged (#130). The vote of a bluff at its fullest, on /prototype/bluff.
 * It compares three layouts, three cameras and three rhythms of the falls.
 */
export const searchSchema = z.object({
  disposition: z.enum(['rangs', 'gradins', 'pancartes']).catch('rangs'),
  camera: z.enum(['fixe', 'penche', 'zoom']).catch('fixe'),
  rythme: z.enum(['melange', 'hesite', 'rapide', 'pose', 'accelere', 'rafale']).catch('melange'),
  nom: z.enum(['pancarte', 'portraits', 'bandeau', 'dessus', 'auteur', 'devant']).catch('pancarte'),
  blocs: z.literal([4, 8, 13]).catch(13),
  joueurs: z.literal([2, 6, 12]).catch(12),
  cas: z.enum(['repartis', 'verite', 'mensonge', 'pieges', 'personne']).catch('repartis'),
  monde: z.enum(WORLDS).catch('toy-box'),
  ecran: z.enum(['tv', 'distance']).catch('tv'),
  /** Without the bar, for the screenshots */
  nu: z.boolean().catch(false),
});

export type Params = z.infer<typeof searchSchema>;

export const LABELS = {
  disposition: {
    rangs: 'A · Deux rangs à plat',
    gradins: 'B · Gradins',
    pancartes: 'C · Pancartes en l’air',
  },
  camera: { fixe: 'Fixe', penche: 'Se penche', zoom: 'Zoome' },
  rythme: {
    melange: 'Rapide, tous mélangés',
    hesite: 'Le projecteur hésite',
    rapide: 'Rapide, nom à la chute',
    pose: 'Posé',
    accelere: 'Accéléré',
    rafale: 'Rafale',
  },
  nom: {
    pancarte: 'La pancarte se retourne',
    portraits: 'Portraits en bas',
    bandeau: 'Bandeau en bas',
    dessus: 'Au-dessus du trou',
    auteur: 'Au-dessus de l’auteur',
    devant: 'Devant le bloc',
  },
  cas: {
    repartis: 'Votes répartis',
    verite: 'Tous sur la vérité',
    mensonge: 'Tous sur un mensonge',
    pieges: 'Chaque mensonge piège',
    personne: 'Personne ne trouve',
  },
} as const;

export const QUESTION = 'Qu’est-ce qui a envahi les rues de Boston en janvier 1919 ?';

const TRUTH = 'UNE VAGUE DE MELASSE';

// The longest a proposal can be is 26 characters: most of these are, cut in different places
const LIES = [
  'TROIS CENTS COCHONS VOLES',
  'UN TROUPEAU DE BISONS ROUX',
  'DES CRABES ROUGES AFFAMES',
  'LA MOUSSE D’UNE BLANCHERIE',
  'HUIT TONNES DE CHOCOLAT',
  'CHAMPIGNONS PHOSPHORESCENT',
  'MANIFESTANTS EN PYJAMA',
  'LES RATS',
  'UN CIRQUE EN FUITE',
  'BIERE',
  'DES HOMARDS PAR MILLIERS',
  'UNE MAREE DE CONFITURE',
];

const NAMES = [
  'Léa',
  'Tom',
  'Maximilien',
  'Inès',
  'Jean-Christophe',
  'Zoé',
  'Hugo',
  'Camille',
  'Noé',
  'Marguerite',
  'Sam',
  'Papy Bernard',
];

const COLOURS = [
  'red',
  'blue',
  'yellow',
  'pink',
  'lime',
  'orange',
  'cyan',
  'purple',
  'white',
  'green',
  'brown',
  'navy',
] as const;

const HATS = ['crown', 'top', 'party', 'cap', 'beanie', 'chef', 'viking', 'cowboy'] as const;
const FACES = ['happy', 'laughing', 'winking', 'surprised', 'cool', 'grumpy'] as const;

export interface Proposal {
  text: string;
  isTrue: boolean;
  /** Null for the truth and for a ready-made lie */
  author: string | null;
  voters: number[];
}

export const letterOf = (index: number) => 'ABCDEFGHIJKLM'.charAt(index);

export const signatureOf = ({ isTrue, author }: Proposal) =>
  isTrue ? 'La vérité !' : (author ?? 'Quiz Party');

/** Everything about the round: who wrote what, who voted for what, and what each one wins. */
export const roundOf = ({ blocs, joueurs, cas }: Params) => {
  const ids = Array.from({ length: blocs }, (_, id) => id);
  const order = ids.toSorted((a, b) => scatter(a * 3.7 + blocs) - scatter(b * 3.7 + blocs));
  const truth = blocs - 1;
  const lies = blocs - 1;

  const voteOf = (player: number) => {
    if (cas === 'verite') {
      return truth;
    }

    if (cas === 'mensonge') {
      return player === 0 ? truth : 0;
    }

    if (cas === 'personne') {
      return [1, 0, 3, 4][player % 4] === player ? 5 : ([1, 0, 3, 4][player % 4] ?? 0);
    }

    if (cas === 'pieges') {
      return (player + 1) % Math.min(lies, joueurs);
    }

    if (joueurs === 2) {
      return player === 0 ? truth : 0;
    }

    const pick = scatter(player * 5.3 + blocs + 0.2);
    const lie = Math.floor(scatter(player * 2.9 + 0.6) * Math.min(lies, 6));

    if (pick < 0.3) {
      return truth;
    }

    return lie === player ? (lie + 1) % lies : lie;
  };

  const votes = Array.from({ length: joueurs }, (_, player) => voteOf(player));
  const votersOf = (id: number) => votes.flatMap((vote, player) => (vote === id ? [player] : []));

  const proposals = order.map(
    id =>
      ({
        text: id === truth ? TRUTH : (LIES[id] ?? ''),
        isTrue: id === truth,
        author: id !== truth && id < joueurs ? (NAMES[id] ?? null) : null,
        voters: votersOf(id),
      }) satisfies Proposal,
  );

  const players = votes.map((vote, index) => {
    const trapped = index < lies ? votersOf(index).length : 0;

    return {
      name: NAMES[index] ?? '',
      look: {
        colour: COLOURS[index] ?? 'red',
        hat: HATS[index % HATS.length] ?? 'cap',
        face: FACES[index % FACES.length] ?? 'happy',
      },
      points: 0,
      isConnected: true,
      isWaiting: false,
      hasAnswered: true,
      answer: order.indexOf(vote),
      faster: (index * 5) % joueurs,
      gain: (vote === truth ? 100 : 0) + 25 * trapped,
      place: 1,
      placeBefore: 1,
      move: 0,
      gesture: null,
      line: null,
    } satisfies TvPlayer;
  });

  return { proposals, players };
};

const USELESS_AT = 1;
const AFTER_USELESS = 1.1;

/** `gap` before each lie is named, and `lead` from its name to its fall. */
const RHYTHMS = {
  melange: (_: number) => ({ gap: 0, lead: 0 }),
  hesite: (_: number) => ({ gap: 0, lead: 0 }),
  rapide: (_: number) => ({ gap: 0, lead: 0 }),
  pose: (_: number) => ({ gap: 1.2, lead: 1.4 }),
  accelere: (rank: number) => ({
    gap: Math.max(0.35, 1.1 * 0.78 ** rank),
    lead: Math.max(0.75, 1.4 * 0.88 ** rank),
  }),
  rafale: (_: number) => ({ gap: 0.3, lead: 0.7 }),
};

const LAST = { gap: 1.3, lead: 1.5 };

export interface Fall {
  index: number;
  /** When the name of its author shows, in seconds after the first tremor: null when it trapped nobody */
  namedAt: number | null;
  fallsAt: number;
}

/** The spotlight goes to a block at this time, whether it is true or not. */
export interface Look {
  index: number;
  at: number;
}

/** The author shows only once the block falls: a name or a close-up before would say that it is a lie. */
export const isSurprise = (rythme: Params['rythme']) =>
  ['melange', 'hesite', 'rapide'].includes(rythme);

/**
 * The lies without a vote fall together, then the others one by one. The order must look random:
 * from the fewest votes to the most, a block with few votes that still stands would be the truth.
 * When nobody found the truth, the lies without a vote stay until the end: alone without a vote, it would show.
 */
export const fallsOf = (proposals: Proposal[], rythme: Params['rythme']) => {
  const lies = proposals.flatMap(({ isTrue }, index) => (isTrue ? [] : [index]));
  const truth = proposals.findIndex(({ isTrue }) => isTrue);
  const isFound = (proposals[truth]?.voters.length ?? 0) > 0;
  const useless = lies.filter(index => proposals[index]?.voters.length === 0);

  if (rythme === 'melange') {
    const mixed = lies.toSorted((a, b) => scatter(a * 7.3 + 1) - scatter(b * 7.3 + 1));
    const reading = lies.length - useless.length > 6 ? 0.75 : 0.95;
    const falls: Fall[] = [];
    let at = 0.8;

    // What follows a fall depends on who was on it, so it says nothing about the next one
    for (const [rank, index] of mixed.entries()) {
      const isVoted = !useless.includes(index);

      falls.push({ index, namedAt: isVoted ? at : null, fallsAt: at });

      at += (isVoted ? reading : 0.4) + (rank === mixed.length - 2 ? 0.5 : 0);
    }

    return { falls, looks: [], toldAt: at + 0.2 };
  }

  const useful = lies
    .filter(index => !useless.includes(index))
    .toSorted((a, b) => scatter(a * 7.3 + 1) - scatter(b * 7.3 + 1));

  const together = (fallsAt: number) => useless.map(index => ({ index, namedAt: null, fallsAt }));
  const isFirst = useless.length > 0 && isFound;
  const falls: Fall[] = isFirst ? together(USELESS_AT) : [];
  const looks: Look[] = [];
  let at = isFirst ? USELESS_AT + (rythme === 'rapide' ? 0.3 : AFTER_USELESS) : 0.4;

  for (const [rank, index] of useful.entries()) {
    const isLast = rank === useful.length - 1;

    if (rythme === 'rapide') {
      at += isLast ? 1.4 : 0.85;

      falls.push({ index, namedAt: at, fallsAt: at });
    } else if (rythme === 'hesite') {
      const others = [...useful.slice(rank + 1), truth];
      const hops = isLast ? 4 : Math.max(1, 3 - rank);
      const pace = isLast ? 0.5 : 0.38;
      const seed = Math.floor(scatter(rank * 3.1 + 0.7) * others.length);

      for (let hop = 0; hop < hops; hop += 1) {
        const other = others[(seed + hop) % others.length] ?? truth;

        looks.push({ index: isLast && hop % 2 === 0 ? index : other, at });

        at += pace;
      }

      looks.push({ index, at });

      at += isLast ? 0.8 : 0.45;

      falls.push({ index, namedAt: at, fallsAt: at });

      at += Math.max(0.35, 0.9 - rank * 0.15);
    } else {
      const { gap, lead } = isLast && rythme !== 'pose' ? LAST : RHYTHMS[rythme](rank);
      const namedAt = at + gap;

      at = namedAt + lead;

      falls.push({ index, namedAt, fallsAt: at });
    }
  }

  if (useless.length > 0 && !isFound) {
    at += 1.6;

    falls.push(...together(at));
  }

  return { falls, looks, toldAt: at + 0.7 };
};

interface Spot {
  x: number;
  z: number;
  top: number;
  size: [number, number];
}

/** Where the blocks stand. Beyond 4, they are in two rows, the shorter one in front. */
export const blocksOf = (count: number, disposition: Params['disposition']) => {
  const front = count <= 4 ? count : Math.floor(count / 2);
  const back = count - front;
  const size = ({ 4: [6, 5], 8: [5.6, 4.2], 13: [4.1, 4] } as const)[count] ?? [4.1, 4];
  const gap = size[0] + (count === 13 ? 0.45 : 0.7);

  const rows = {
    rangs: { front: -4.4, back: -12.2, frontTop: 0, backTop: 0 },
    gradins: { front: -4.4, back: -9.8, frontTop: 0, backTop: 3.2 },
    pancartes: { front: -2, back: -8.4, frontTop: 0, backTop: 2 },
  }[disposition];

  return Array.from({ length: count }, (_, index) => {
    const isBack = index < back;
    const inRow = isBack ? back : front;
    const place = isBack ? index : index - back;
    const middle = (inRow - 1) / 2;
    const curve = disposition === 'pancartes' && count > 4 ? 0.28 * (place - middle) ** 2 : 0;

    return {
      x: (place - middle) * gap,
      z:
        count <= 4
          ? disposition === 'pancartes'
            ? -5
            : -6.5
          : (isBack ? rows.back : rows.front) + curve * 0.5 - 0.6,
      top: count <= 4 ? 0 : isBack ? rows.backTop : rows.frontTop,
      size: [size[0], size[1]],
    } satisfies Spot;
  });
};

/** Where the voters of a block stand on it, the fastest in front. */
export const spotOn = ({ x, z, size: [width, depth] }: Spot, rank: number, count: number) => {
  const perRow = count <= 3 ? count : count <= 6 ? 3 : 4;
  const row = Math.floor(rank / perRow);
  const inRow = Math.min(perRow, count - row * perRow);
  const gap = perRow === 1 ? 0 : Math.min(1.7, (width - 0.9) / (perRow - 1));
  const rows = Math.ceil(count / perRow);
  const rowGap = rows === 1 ? 0 : Math.min(1.5, (depth - 1.2) / (rows - 1));

  return [
    x + ((rank % perRow) - (inRow - 1) / 2) * gap,
    z + (rows === 1 ? 0.3 : depth / 2 - 0.6 - row * rowGap),
  ] satisfies [number, number];
};

/** What the TV says when a lie falls: "Inès a piégé Léa et Hugo". */
export const trapOf = (proposal: Proposal, players: TvPlayer[]) => {
  const names = proposal.voters.map(voter => players[voter]?.name ?? '');
  const [last = '', ...others] = names.toReversed();

  if (names.length > 3) {
    return `a piégé ${names.length} joueurs !`;
  }

  return others.length === 0
    ? `a piégé ${last}`
    : `a piégé ${others.toReversed().join(', ')} et ${last}`;
};
