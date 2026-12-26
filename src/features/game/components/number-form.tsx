import { useId, useRef, useState } from 'react';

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
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState('');
  const [error, setError] = useState<string>();

  return (
    <form
      noValidate
      className="flex w-full flex-col gap-2.5"
      onSubmit={event => {
        event.preventDefault();

        const number = parseNumber(text);

        if (number === null) {
          setError(
            text.includes('.')
              ? 'Écris ton nombre sans point, comme 1500 ou 3,5.'
              : 'Écris un nombre, comme 12, -5 ou 3,5.',
          );
        } else {
          onSend(number);
        }
      }}
    >
      <label htmlFor={id} className="font-semibold">
        Ton nombre{unit !== null && ` (${unit})`}
      </label>
      <div className="flex items-center gap-2.5">
        <Button
          size="lg"
          variant="outline"
          type="button"
          aria-label="Changer le signe"
          onClick={() => {
            setText(text.startsWith('-') ? text.slice(1) : `-${text}`);

            inputRef.current?.focus();
          }}
        >
          ±
        </Button>
        <Input
          ref={inputRef}
          id={id}
          value={text}
          onChange={event => {
            setText(event.target.value);

            setError(undefined);
          }}
          inputMode="decimal"
          enterKeyHint="send"
          autoComplete="off"
          maxLength={MAX_NUMBER_LENGTH}
          aria-invalid={error !== undefined}
          aria-describedby={`${id}-error`}
        />
      </div>
      <p id={`${id}-error`} role="alert" className="font-medium text-destructive empty:hidden">
        {error}
      </p>
      <Button type="submit" size="lg">
        Valider
      </Button>
    </form>
  );
}
