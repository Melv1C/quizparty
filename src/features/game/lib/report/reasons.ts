import * as z from 'zod';

export const reportReasonSchema = z.enum([
  'wrong-answer',
  'several-answers',
  'bad-wording',
  'outdated',
  'wrong-fact',
]);

/** Whether a player can report the question, or already did: null when they cannot. */
export const reportSchema = z.enum(['open', 'sent']).nullable();

export type ReportReason = z.infer<typeof reportReasonSchema>;

/** What is wrong with a question, as the players pick it and the issue tells it. */
export const REPORT_REASONS: Record<ReportReason, string> = {
  'wrong-answer': 'Réponse fausse',
  'several-answers': 'Plusieurs réponses possibles',
  'bad-wording': 'Mal formulée',
  outdated: 'Plus à jour',
  'wrong-fact': 'Explication fausse',
};
