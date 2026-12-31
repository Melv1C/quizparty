import { useState } from 'react';

import { TextForm } from '@/features/game/components/text-form';
import { MAX_LIE_LENGTH } from '@/features/game/lib/bluff/lies';
import { typeset } from '@/features/game/lib/wording';

export function LieForm({
  takenLie,
  onSend,
}: {
  /** What this player wrote last, when someone had already taken it */
  takenLie: string | null | undefined;
  onSend: (lie: string) => void;
}) {
  const [sentLie, setSentLie] = useState<string>();

  const errorOf = (lie: string | undefined) => {
    if (lie === '') {
      return 'Écris ton mensonge.';
    }

    return lie === takenLie ? typeset('Déjà pris !') : undefined;
  };

  return (
    <TextForm
      label="Ton mensonge"
      action="Piéger les autres"
      maxLength={MAX_LIE_LENGTH}
      hasCount
      error={errorOf(sentLie)}
      onSend={text => {
        const lie = text.trim();

        setSentLie(lie);

        if (lie !== '') {
          onSend(lie);
        }
      }}
    />
  );
}
