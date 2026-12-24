import { randomInt } from 'node:crypto';

import { lookSchema, type Look } from '@/features/character/lib/look';

const { colour, hat, face } = lookSchema.shape;

/** The look of a player who has not picked one yet. */
export const randomLook = () =>
  ({
    colour: colour.options[randomInt(colour.options.length)],
    hat: hat.options[randomInt(hat.options.length)],
    face: face.options[randomInt(face.options.length)],
  }) satisfies Look;
