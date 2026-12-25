import { createContext } from 'react';

import type { World } from '@/features/game/lib/worlds';
import { PAINT } from '@/lib/paint';

export interface Ambience {
  background: string;
  light: { sky: string; ground: string; suspense: string };
  /** What the platforms stand on */
  tower: string;
}

/** The colours that a world gives to what every world has. */
export const AMBIENCES: Record<World, Ambience> = {
  'toy-box': {
    background: '#bfe3ff',
    light: { sky: '#ffffff', ground: '#8a86ff', suspense: '#ffffff' },
    tower: PAINT.cream,
  },
  volcano: {
    background: '#ffb27a',
    light: { sky: '#fff0e6', ground: '#ff7a45', suspense: '#ff7f66' },
    tower: '#5a4660',
  },
  jungle: {
    background: '#c9f2dc',
    light: { sky: '#f6ffe9', ground: '#4f9f86', suspense: '#b4f0c4' },
    tower: '#8a5a3c',
  },
  snack: {
    background: '#ffe6ef',
    light: { sky: '#fff8f2', ground: '#ffc4b4', suspense: '#ffb8d6' },
    tower: '#e0a65f',
  },
  ice: {
    background: '#1c2a6e',
    light: { sky: '#f4f9ff', ground: '#8fbcff', suspense: '#c3a8ff' },
    tower: '#a9dcff',
  },
  pirates: {
    background: '#ffc48f',
    light: { sky: '#fff6e6', ground: '#e8b48c', suspense: '#ffc27a' },
    tower: '#a5653a',
  },
};

export const WorldContext = createContext<World>('toy-box');
