import * as z from 'zod';

/** The index of a choice, a number or a text, as the type of the question says. */
export const answerSchema = z.union([z.number(), z.string()]).nullable();

export type AnswerValue = NonNullable<z.infer<typeof answerSchema>>;

/** The time to answer each type of question, in milliseconds. */
export const COUNTDOWNS = { choice: 20_000, number: 30_000, text: 30_000 };
