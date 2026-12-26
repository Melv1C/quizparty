import { useId, useState, type ComponentProps } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function TextForm({
  label,
  action,
  error,
  children,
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
  const [sent, setSent] = useState('');
  const shownError = text === sent ? error : undefined;

  return (
    <form
      noValidate
      className="flex w-full flex-col gap-2.5 text-left"
      onSubmit={event => {
        event.preventDefault();

        setSent(text);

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
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="go"
        aria-invalid={shownError !== undefined}
        aria-describedby={`${id}-error`}
        {...input}
      />
      <p id={`${id}-error`} role="alert" className="font-medium text-destructive empty:hidden">
        {shownError}
      </p>
      {children}
      <Button type="submit" size="lg">
        {action}
      </Button>
    </form>
  );
}
