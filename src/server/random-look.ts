import { lookSchema, type Look } from '@/features/character/lib/look';

import { drawBelow } from './draw';

const { colour, hat, face } = lookSchema.shape;

export const randomLook = () =>
  ({
    colour: colour.options[drawBelow(colour.options.length, 'look')],
    hat: hat.options[drawBelow(hat.options.length, 'look')],
    face: face.options[drawBelow(face.options.length, 'look')],
  }) satisfies Look;
