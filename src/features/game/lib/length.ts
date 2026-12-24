/** How many questions a game can have. */
export const LENGTHS = [10, 15, 25] as const;

export type Length = (typeof LENGTHS)[number];
