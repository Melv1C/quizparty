export const CODE_LENGTH = 4;

export const allCodes = () =>
  Array.from({ length: 10 ** CODE_LENGTH }, (_, i) => String(i).padStart(CODE_LENGTH, '0'));

export const isCode = (text: string) => /^\d+$/u.test(text) && text.length === CODE_LENGTH;
