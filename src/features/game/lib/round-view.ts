import * as z from 'zod';

import { lookSchema } from '@/features/character/lib/look';
import { answerSchema } from '@/features/game/lib/answer';
import { reactionsSchema } from '@/features/game/lib/reactions';
import { stepSchema } from '@/features/game/lib/steps/steps';

const anyRoundSchema = z.object({
  step: stepSchema,
  text: z.string(),
  timeLeft: z.number(),
  fullTime: z.number(),
  isPaused: z.boolean(),
  explanation: z.string().nullable(),
  position: z.int(),
  total: z.int(),
  isLast: z.boolean(),
});

const choicesSchema = z.array(z.string());
const choiceIndexSchema = z.int().nullable();
const unitSchema = z.string().nullable();
const authorsSchema = z.array(z.string().nullable());

/**
 * A question as a screen sees it. `timeLeft` is in milliseconds, until the end of the step: 0 when it waits for the captain.
 * `fullTime` is what the step gave to answer, in milliseconds too.
 * During the `question`, the players of a bluff write their lies. Then its `choices` are what they `vote` among.
 * During the `fall`, the wrong answers fall one by one: the stage knows the right one and who wrote the lies, not the phones.
 * `rightAnswer` is null until this screen may know it. That of a choice is its index in `choices`.
 * `position` counts from 1, up to `total` for the last question of the game.
 */
export const roundSchema = z.discriminatedUnion('type', [
  anyRoundSchema.extend({
    type: z.literal('choice'),
    choices: choicesSchema,
    rightAnswer: choiceIndexSchema,
  }),
  anyRoundSchema.extend({
    type: z.literal('number'),
    unit: unitSchema,
    rightAnswer: z.number().nullable(),
  }),
  anyRoundSchema.extend({ type: z.literal('text'), rightAnswer: z.string().nullable() }),
  anyRoundSchema.extend({
    type: z.literal('bluff'),
    choices: choicesSchema,
    rightAnswer: choiceIndexSchema,
    /** Who wrote each choice, once the lies fall: null for the truth and for a ready-made lie */
    authors: authorsSchema,
  }),
]);

export const tvPlayerSchema = z.object({
  name: z.string(),
  look: lookSchema,
  points: z.number(),
  isConnected: z.boolean(),
  /** They joined too late for this question */
  isWaiting: z.boolean(),
  hasAnswered: z.boolean(),
  answer: answerSchema,
  /** How many players answered before them: 0 without an answer */
  faster: z.int(),
  /** What they win with this question: it only counts in `points` from the reveal */
  gain: z.number(),
  /** From the reveal: a trap gives points to a player who is wrong */
  isRight: z.boolean(),
  /** In the ranking: players with the same points share a place */
  place: z.int(),
  /** Their place before this question */
  placeBefore: z.int(),
  /** The places won with this question, or lost when negative */
  move: z.int(),
  ...reactionsSchema.shape,
});

export type AnyRoundView = z.infer<typeof anyRoundSchema>;

export type RoundView = z.infer<typeof roundSchema>;

export type RoundOf<Type extends RoundView['type']> = Extract<RoundView, { type: Type }>;

export type TvPlayer = z.infer<typeof tvPlayerSchema>;
