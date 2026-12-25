export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 12;

export const MAX_NAME_LENGTH = 16;

export const MAX_TEXT_LENGTH = 40;

export const LENGTHS = [10, 15, 25] as const;

export type Length = (typeof LENGTHS)[number];
