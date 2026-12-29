import type { ReactNode } from 'react';

/** One advanced option: its name, what the current pick means, and its buttons. */
export function OptionGroup({
  name,
  count,
  hint,
  action,
  children,
}: {
  name: string;
  /** How many of them are on */
  count?: string;
  hint: ReactNode;
  /** A button beside the name, for the whole group */
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <fieldset aria-label={name}>
      <div className="flex items-center justify-between">
        <p className="font-semibold">
          {name}
          {count !== undefined && <span className="font-normal"> · {count}</span>}
        </p>
        {action}
      </div>
      <p aria-live="polite" className="mb-2 text-sm text-muted-foreground">
        {hint}
      </p>
      {children}
    </fieldset>
  );
}
