import { Flag } from 'lucide-react';
import { useState } from 'react';

import { Panel } from '@/components/panel';
import { Button } from '@/components/ui/button';
import { wordingOf } from '@/features/game/lib/answer-wording';
import type { ClientMessage } from '@/features/game/lib/messages';
import { REPORT_REASONS, reportReasonSchema } from '@/features/game/lib/report/reasons';
import type { RoundView } from '@/features/game/lib/round-view';
import type { PlayerView } from '@/features/game/lib/screen-view';
import { typeset } from '@/features/game/lib/wording';
import { showNearest } from '@/lib/scroll';

/** What a player reports the question with, from the reveal to the next question. "Annuler" takes the place of "Signaler la question", so a double tap there does nothing. */
export function ReportQuestion({
  player: { report, round },
  onSend,
}: {
  player: PlayerView;
  onSend: (message: ClientMessage) => void;
}) {
  if (report === null || round === null) {
    return null;
  }

  return (
    <section
      aria-label="Signaler la question"
      className="mx-auto w-full max-w-md px-1.5 pt-2 lying:mx-0 lying:w-auto lying:max-w-none lying:pt-0 lying:pb-safe-1 lying:has-data-[slot=panel]:w-full lying:has-data-[slot=panel]:pt-2"
    >
      <output>
        {report === 'sent' && (
          <p className="flex h-11 items-center gap-2 px-3 text-sm font-semibold">
            <Flag aria-hidden className="size-4" />
            {typeset('Merci, c’est signalé !')}
          </p>
        )}
      </output>
      {report === 'open' && <ReportForm round={round} onSend={onSend} />}
    </section>
  );
}

function ReportForm({
  round,
  onSend,
}: {
  round: RoundView;
  onSend: (message: ClientMessage) => void;
}) {
  const [isAsking, setIsAsking] = useState(false);

  if (!isAsking) {
    return (
      <Button
        key="ask"
        variant="ghost"
        onClick={() => {
          setIsAsking(true);
        }}
      >
        <Flag aria-hidden />
        Signaler la question
      </Button>
    );
  }

  return (
    <>
      <Panel className="mx-2.5 mb-3 flex flex-col gap-3 p-4">
        <div className="wrap-break-word">
          <p className="font-semibold">{typeset(round.text)}</p>
          {round.rightAnswer !== null && (
            <p className="text-sm font-medium">
              La bonne réponse : <strong>{wordingOf(round, round.rightAnswer)}</strong>
            </p>
          )}
        </div>
        <h2 className="font-display">{typeset('Qu’est-ce qui ne va pas ?')}</h2>
        <div className="flex flex-wrap gap-2">
          {reportReasonSchema.options.map(reason => (
            <Button
              key={reason}
              variant="outline"
              className="grow"
              onClick={() => {
                onSend({ type: 'report', reason });
              }}
            >
              {REPORT_REASONS[reason]}
            </Button>
          ))}
        </div>
      </Panel>
      <Button
        key={round.step}
        ref={showNearest}
        variant="ghost"
        className="scroll-mb-14"
        onClick={() => {
          setIsAsking(false);
        }}
      >
        Annuler
      </Button>
    </>
  );
}
