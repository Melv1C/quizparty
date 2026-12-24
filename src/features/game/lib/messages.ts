import * as z from 'zod';

export const MAX_NAME_LENGTH = 16;

/** What a screen sends to the server. */
export const clientMessageSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('host') }),
  z.object({ type: z.literal('enter'), code: z.string(), secret: z.string().nullable() }),
  z.object({ type: z.literal('join'), name: z.string().max(MAX_NAME_LENGTH) }),
]);

const playerNamesSchema = z.array(z.string());
const refusalSchema = z.enum(['name-empty', 'name-taken', 'game-full']);

/** What the server sends to a screen: each message is all that the screen has to show. */
export const serverMessageSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('tv'), code: z.string(), players: playerNamesSchema }),
  z.object({ type: z.literal('unknown-game') }),
  z.object({ type: z.literal('name-needed'), refusal: refusalSchema.nullable() }),
  z.object({
    type: z.literal('player'),
    name: z.string(),
    isCaptain: z.boolean(),
    secret: z.string(),
  }),
]);

export type ClientMessage = z.infer<typeof clientMessageSchema>;

export type ServerMessage = z.infer<typeof serverMessageSchema>;

export type Refusal = z.infer<typeof refusalSchema>;
