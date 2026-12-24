import * as z from 'zod';

import { LENGTHS } from './length';
import { roundSchema, tvPlayerSchema } from './round-view';

export const MAX_NAME_LENGTH = 16;

const MAX_NUMBER = 1e15;

/** What a screen sends to the server. */
export const clientMessageSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('host') }),
  z.object({ type: z.literal('enter'), code: z.string(), secret: z.string().nullable() }),
  z.object({ type: z.literal('join'), name: z.string().max(MAX_NAME_LENGTH) }),
  z.object({ type: z.literal('start'), length: z.literal(LENGTHS) }),
  z.object({ type: z.literal('answer'), answer: z.number().min(-MAX_NUMBER).max(MAX_NUMBER) }),
]);

const refusalSchema = z.enum(['name-empty', 'name-taken', 'game-full']);

/** What the server sends to a screen: each message is all that the screen has to show. */
export const serverMessageSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('tv'),
    code: z.string(),
    players: z.array(tvPlayerSchema),
    round: roundSchema.nullable(),
  }),
  z.object({ type: z.literal('unknown-game') }),
  z.object({ type: z.literal('name-needed'), refusal: refusalSchema.nullable() }),
  z.object({
    type: z.literal('player'),
    name: z.string(),
    isCaptain: z.boolean(),
    secret: z.string(),
    canStart: z.boolean(),
    points: z.number(),
    place: z.int(),
    answer: z.number().nullable(),
    gain: z.number(),
    round: roundSchema.nullable(),
  }),
]);

export type ClientMessage = z.infer<typeof clientMessageSchema>;

export type ServerMessage = z.infer<typeof serverMessageSchema>;

export type Refusal = z.infer<typeof refusalSchema>;
