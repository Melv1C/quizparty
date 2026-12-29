import type { Round } from '@/features/game/engine/game';
import type { Question } from '@/features/game/engine/question';
import type { AnswerValue } from '@/features/game/lib/answer';
import { REPORT_REASONS, type ReportReason } from '@/features/game/lib/report/reasons';
import { wordingOf } from '@/features/game/lib/wording';
import { version } from '~/package.json';

export interface QuestionReport {
  question: Question;
  reason: ReportReason;
  /** What the player who reports it answered */
  answer: AnswerValue | null;
}

export const reportOn = (
  { question, proposals, answers }: Round,
  secret: string,
  reason: ReportReason,
) => {
  const answer = answers.get(secret)?.value ?? null;

  return {
    question,
    reason,
    answer: typeof answer === 'number' ? (proposals[answer]?.text ?? answer) : answer,
  } satisfies QuestionReport;
};

/** The title of the only issue about this question. */
export const titleOf = ({ text }: Question) => `Question signalée : ${text}`;

const asCode = (text: string) => {
  const longest = Math.max(2, ...(text.match(/`+/gu) ?? []).map(({ length }) => length));
  const fence = '`'.repeat(longest + 1);

  return `${fence}text\n${text}\n${fence}`;
};

/** One report: the text of a player stays in a code block, where it links and mentions nothing. */
export const commentOf = ({ question, reason, answer }: QuestionReport) =>
  [
    `**Raison** : ${REPORT_REASONS[reason]}`,
    ...(question.type === 'bluff' ? ['**Jouée en bluff**'] : []),
    `**Version** : ${version}`,
    answer === null
      ? '**Réponse du joueur** : aucune'
      : `**Réponse du joueur** :\n\n${asCode(wordingOf(question, answer))}`,
  ].join('\n\n');

/** The question, then its first report. */
export const bodyOf = (report: QuestionReport) => {
  const { question } = report;
  const { text, theme, rightAnswer, funFact } = question;

  const choices =
    question.type === 'choice' || question.type === 'bluff'
      ? [`**Choix** : ${question.choices.map((_, index) => wordingOf(question, index)).join(', ')}`]
      : [];

  return [
    `**Question** : ${text}`,
    ...choices,
    `**Bonne réponse** : ${wordingOf(question, rightAnswer)}`,
    `**Anecdote** : ${funFact}`,
    `**Thème** : ${theme}`,
    '---',
    commentOf(report),
  ].join('\n\n');
};
