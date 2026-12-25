import type { ServerMessage } from './messages';

export type TvView = Extract<ServerMessage, { type: 'tv' }>;

export type PlayerView = Extract<ServerMessage, { type: 'player' }>;

/** What the 3D scene shows, besides the round. */
export type StageView = NonNullable<PlayerView['stage']>;
