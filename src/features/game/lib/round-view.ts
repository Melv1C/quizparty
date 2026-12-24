import * as z from 'zod';

/** How long the characters take to reach their platform, in milliseconds. */
export const RUN_TIME = 2400;

/** What names a choice on every screen. */
export const letterOf = (choice: number) => 'ABCD'.charAt(choice);

const choiceSchema = z.int().nullable();

/** A question as a screen sees it. `timeLeft` is in milliseconds, until the end of the step. */
export const roundSchema = z.object({
  step: z.enum(['question', 'run', 'reveal', 'ranking', 'podium']),
  text: z.string(),
  choices: z.array(z.string()),
  timeLeft: z.number(),
  rightChoice: choiceSchema,
  funFact: z.string().nullable(),
  isLast: z.boolean(),
});

/** A player as the TV sees them. */
export const tvPlayerSchema = z.object({
  name: z.string(),
  points: z.number(),
  hasAnswered: z.boolean(),
  choice: choiceSchema,
  gain: z.number(),
  /** In the ranking: players with the same points share a place */
  place: z.int(),
  /** The places won with this question, or lost when negative */
  move: z.int(),
});

export type RoundView = z.infer<typeof roundSchema>;

export type TvPlayer = z.infer<typeof tvPlayerSchema>;
