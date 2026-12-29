import { useId, useState, type ComponentProps } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function TextForm({
  label,
  action,
  error,
  hasCount = false,
  children,
  onSend,
  ...input
}: {
  label: string;
  action: string;
  error?: string | undefined;
  /** Shows how much of `maxLength` is used: the field stops there without a word */
  hasCount?: boolean;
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
      <div className="flex justify-between gap-2 font-semibold">
        <label htmlFor={id}>{label}</label>
        {hasCount && (
          <span aria-hidden className="text-muted-foreground tabular-nums">
            {text.length} / {input.maxLength}
          </span>
        )}
      </div>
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
