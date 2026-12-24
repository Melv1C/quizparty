import { useId, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { parseNumber } from '@/features/game/lib/number';

const MAX_LENGTH = 15;

/** Where a player types a number, with the numeric keypad of their phone. */
export function NumberForm({
  unit,
  onSend,
}: {
  unit: string | null;
  onSend: (number: number) => void;
}) {
  const id = useId();
  const [text, setText] = useState('');
  const [isRefused, setIsRefused] = useState(false);

  return (
    <form
      noValidate
      className="flex w-full flex-col gap-3"
      onSubmit={event => {
        event.preventDefault();

        const number = parseNumber(text);

        setIsRefused(number === null);

        if (number !== null) {
          onSend(number);
        }
      }}
    >
      <label htmlFor={id} className="font-semibold">
        Ton nombre
      </label>
      <div className="flex items-center gap-3">
        <Button
          size="lg"
          variant="outline"
          type="button"
          aria-label="Changer le signe"
          onClick={() => {
            setText(text.startsWith('-') ? text.slice(1) : `-${text}`);
          }}
        >
          ±
        </Button>
        <Input
          id={id}
          value={text}
          onChange={event => {
            setText(event.target.value.replaceAll('.', ','));
          }}
          inputMode="decimal"
          autoComplete="off"
          maxLength={MAX_LENGTH}
          aria-invalid={isRefused}
          aria-describedby={`${id}-unit ${id}-error`}
        />
        <span id={`${id}-unit`} className="text-xl font-semibold empty:hidden">
          {unit}
        </span>
      </div>
      <p id={`${id}-error`} role="alert" className="text-destructive empty:hidden">
        {isRefused && 'Écris un nombre, comme 12, -5 ou 3,5.'}
      </p>
      <Button type="submit" size="lg">
        Valider
      </Button>
    </form>
  );
}
