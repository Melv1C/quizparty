import type { ReactNode } from 'react';

interface MessageProps {
  title: string;
  children: ReactNode;
  /** Buttons, the first one the way forward */
  actions?: ReactNode;
  /** Above the title */
  picture?: ReactNode;
}

/** A page that is only a message: not found, an error, no access. */
export function FullPageMessage(props: MessageProps) {
  return (
    <div className="flex min-h-dvh items-center justify-center px-6 py-16">
      <Message {...props} />
    </div>
  );
}

/** A message in a part of a page. */
export function Message({ title, children, actions, picture }: MessageProps) {
  return (
    <div className="w-full max-w-md text-center">
      {picture !== undefined && <div className="mb-6 flex justify-center">{picture}</div>}
      <h1 className="text-4xl/none font-display wrap-break-word">{title}</h1>
      <p className="mt-3 text-lg/snug font-medium text-muted-foreground">{children}</p>
      {actions !== undefined && (
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">{actions}</div>
      )}
    </div>
  );
}
