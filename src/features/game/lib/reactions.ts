import * as z from 'zod';

export const gestureSchema = z.enum(['dance', 'laugh', 'clap', 'rage', 'cry', 'wave']);

/** A line that a player can say, as `index` in the `LINES` of its moment. */
export const lineSchema = z.object({
  moment: z.enum(['right', 'wrong', 'ranking', 'podium']),
  index: z.int().min(0).max(5),
});

const reactionSchema = z.object({ beganAt: z.number(), timeLeft: z.number() });

/**
 * What a player is doing and saying now. `beganAt`, on the clock of the server, tells a reaction
 * from the one before. `timeLeft` is in milliseconds.
 */
export const reactionsSchema = z.object({
  gesture: reactionSchema.extend({ gesture: gestureSchema }).nullable(),
  line: reactionSchema.extend({ line: lineSchema }).nullable(),
});

/** How long a gesture and a line last, in milliseconds: their player waits as long before the next one. */
export const REACTION_TIMES = { gesture: 2400, line: 2800 };

export type Gesture = z.infer<typeof gestureSchema>;

export type Line = z.infer<typeof lineSchema>;
