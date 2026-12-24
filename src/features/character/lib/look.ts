import * as z from 'zod';

/** What makes the character of a player theirs. There is one colour for each player of a full game. */
export const lookSchema = z.object({
  colour: z.enum([
    'red',
    'orange',
    'yellow',
    'lime',
    'green',
    'cyan',
    'blue',
    'navy',
    'purple',
    'pink',
    'brown',
    'white',
  ]),
  hat: z.enum(['crown', 'top', 'party', 'cap', 'beanie', 'chef', 'viking', 'cowboy']),
  face: z.enum(['happy', 'laughing', 'winking', 'surprised', 'cool', 'grumpy']),
});

/** The parts of a look that a player picked. */
export const pickedLookSchema = lookSchema.partial();

export type Look = z.infer<typeof lookSchema>;

export type PickedLook = z.infer<typeof pickedLookSchema>;
