import { pickedLookSchema, type PickedLook } from './look';

const KEY = 'look';

export const readPickedLook = () => {
  const kept: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');

  return pickedLookSchema.safeParse(kept).data ?? {};
};

export const keepPickedLook = (change: PickedLook) => {
  localStorage.setItem(KEY, JSON.stringify({ ...readPickedLook(), ...change }));
};
