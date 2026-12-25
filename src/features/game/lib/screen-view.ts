import type { ServerMessage } from './messages';

export type TvView = Extract<ServerMessage, { type: 'tv' }>;

export type PlayerView = Extract<ServerMessage, { type: 'player' }>;
