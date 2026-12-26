import { Button } from '@/components/ui/button';
import type { AnswerValue } from '@/features/game/lib/answer';
import { MAX_TEXT_LENGTH } from '@/features/game/lib/limits';
import type { ClientMessage } from '@/features/game/lib/messages';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { letterOf, wordingOf } from '@/features/game/lib/wording';
import { CHOICE_PAINTS, INK } from '@/lib/paint';
import { cn } from '@/lib/utils';

import { NumberForm } from './number-form';
import { TextForm } from './text-form';

const hintOf = ({ answer }: PlayerView, round: RoundView) => {
  if (round.isPaused) {
    return 'Tu pourras répondre après la pause.';
  }

  if (round.type === 'choice') {
    return answer === null ? 'Choisis ta plateforme.' : 'Tu peux changer d’avis jusqu’à la fin.';
  }

  if (answer === null) {
    return round.type === 'number'
      ? 'Plus tu es proche, plus tu marques.'
      : 'Les accents et les petites fautes ne comptent pas.';
  }

  return `Ta réponse : ${wordingOf(round, answer)}. Tu peux la changer jusqu’à la fin.`;
};

/** Where a player answers the question, with a hint about what they can still do. */
export function QuestionForm({
  player,
  round,
  isCompact = false,
  onSend,
}: {
  player: PlayerView;
  round: RoundView;
  /** To leave room for the stage */
  isCompact?: boolean;
  onSend: (message: ClientMessage) => void;
}) {
  const sendAnswer = (answer: AnswerValue) => {
    onSend({ type: 'answer', answer });
  };

  return (
    <>
      <fieldset disabled={round.isPaused}>
        {round.type === 'number' && <NumberForm unit={round.unit} onSend={sendAnswer} />}
        {round.type === 'text' && (
          <TextForm
            label="Ta réponse"
            action="Valider"
            maxLength={MAX_TEXT_LENGTH}
            onSend={sendAnswer}
          />
        )}
        {round.type === 'choice' && (
          <Choices
            choices={round.choices}
            chosen={player.answer}
            isCompact={isCompact}
            onChoose={sendAnswer}
          />
        )}
      </fieldset>
      <output className="text-center text-muted-foreground">{hintOf(player, round)}</output>
    </>
  );
}

function Choices({
  choices,
  chosen,
  isCompact,
  onChoose,
}: {
  choices: string[];
  chosen: AnswerValue | null;
  isCompact: boolean;
  onChoose: (choice: number) => void;
}) {
  return (
    <div className={cn('flex flex-col', isCompact ? 'gap-2' : 'gap-3')}>
      {choices.map((choice, index) => (
        <Button
          key={choice}
          size={isCompact ? 'choice-compact' : 'choice'}
          variant={chosen === index ? 'default' : 'outline'}
          aria-pressed={chosen === index}
          onClick={() => {
            onChoose(index);
          }}
        >
          <svg aria-hidden viewBox="0 0 40 40" className={isCompact ? 'size-9' : 'size-11'}>
            <rect
              x={1.5}
              y={1.5}
              width={37}
              height={37}
              rx={9}
              fill={CHOICE_PAINTS[index]}
              stroke={INK}
              strokeWidth={2.5}
            />
            <text x={20} y={28.5} textAnchor="middle" fontSize={24} fontWeight={900} fill={INK}>
              {letterOf(index)}
            </text>
          </svg>
          {choice}
        </Button>
      ))}
    </div>
  );
}
