import { useId, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MAX_NUMBER_LENGTH, parseNumber } from '@/features/game/lib/number';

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
      className="flex w-full flex-col gap-2.5"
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
      <div className="flex items-center gap-2.5">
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
          enterKeyHint="send"
          autoComplete="off"
          maxLength={MAX_NUMBER_LENGTH}
          aria-invalid={isRefused}
          aria-describedby={`${id}-unit ${id}-error`}
        />
        <span id={`${id}-unit`} className="text-xl font-semibold empty:hidden">
          {unit}
        </span>
      </div>
      <p id={`${id}-error`} role="alert" className="font-medium text-destructive empty:hidden">
        {isRefused && 'Écris un nombre, comme 12, -5 ou 3,5.'}
      </p>
      <Button type="submit" size="lg">
        Valider
      </Button>
    </form>
  );
}
