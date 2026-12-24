import { pickedLookSchema, type PickedLook } from './look';

const KEY = 'look';

/** What the player of this phone picked, in this game or an earlier one. */
export const readPickedLook = () => {
  const kept: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');

  return pickedLookSchema.safeParse(kept).data ?? {};
};

/** Keep a change for the next games. */
export const keepPickedLook = (change: PickedLook) => {
  localStorage.setItem(KEY, JSON.stringify({ ...readPickedLook(), ...change }));
};
