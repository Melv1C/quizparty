const LINE_LENGTH = 13;

const cut = (text: string) =>
  text.length > LINE_LENGTH ? `${text.slice(0, LINE_LENGTH - 1).trimEnd()}…` : text;

/** An answer on the two lines of a sign, cut when it is too long. */
export function signLines(text: string) {
  if (text.length <= LINE_LENGTH) {
    return [text];
  }

  const space = text.lastIndexOf(' ', LINE_LENGTH);
  const end = space > 0 ? space : LINE_LENGTH;

  return [text.slice(0, end), cut(text.slice(end).trimStart())];
}
