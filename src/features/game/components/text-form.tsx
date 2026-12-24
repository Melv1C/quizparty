import { useId, useState, type ComponentProps } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

/** A phone form with one big field. */
export function TextForm({
  label,
  action,
  error,
  onSend,
  ...input
}: {
  label: string;
  action: string;
  error?: string | undefined;
  onSend: (text: string) => void;
} & ComponentProps<typeof Input>) {
  const id = useId();
  const [text, setText] = useState('');

  return (
    <form
      noValidate
      className="flex w-full flex-col gap-3 text-left"
      onSubmit={event => {
        event.preventDefault();

        onSend(text);
      }}
    >
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <Input
        id={id}
        value={text}
        onChange={event => {
          setText(event.target.value);
        }}
        autoComplete="off"
        aria-invalid={error !== undefined}
        aria-describedby={`${id}-error`}
        {...input}
      />
      <p id={`${id}-error`} role="alert" className="text-destructive empty:hidden">
        {error}
      </p>
      <Button type="submit" size="lg">
        {action}
      </Button>
    </form>
  );
}
