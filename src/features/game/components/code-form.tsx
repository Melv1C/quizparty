import { useId, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CODE_LENGTH, isCode } from '@/features/game/lib/code';

export function CodeForm({ onSend }: { onSend: (code: string) => void }) {
  const errorId = useId();
  const [code, setCode] = useState('');
  const [isRefused, setIsRefused] = useState(false);

  return (
    <form
      noValidate
      className="flex flex-col gap-2"
      onSubmit={event => {
        event.preventDefault();

        if (isCode(code)) {
          onSend(code);
        } else {
          setIsRefused(true);
        }
      }}
    >
      <div className="flex gap-2">
        <Input
          aria-label="Le code de la partie"
          variant="code"
          placeholder="Code"
          inputMode="numeric"
          autoComplete="off"
          enterKeyHint="go"
          maxLength={CODE_LENGTH}
          value={code}
          aria-invalid={isRefused}
          aria-describedby={errorId}
          onChange={event => {
            setCode(event.target.value);

            setIsRefused(false);
          }}
        />
        <Button type="submit" size="beside-code">
          Rejoindre
        </Button>
      </div>
      <p id={errorId} role="alert" className="font-medium text-destructive empty:hidden">
        {isRefused && `Le code a ${CODE_LENGTH} chiffres.`}
      </p>
    </form>
  );
}
