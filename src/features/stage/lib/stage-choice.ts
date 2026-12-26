import * as z from 'zod';

const KEY = 'stage-choice';

const choiceSchema = z.enum(['dropped', 'kept']);

/** `dropped` when the page took the 3D away, `kept` once the player turned it back on. */
export type StageChoice = z.infer<typeof choiceSchema>;

export const readStageChoice = () => choiceSchema.safeParse(sessionStorage.getItem(KEY)).data;

export const keepStageChoice = (choice: StageChoice) => {
  sessionStorage.setItem(KEY, choice);
};

/** Whether this device can draw the stage at all, asked without loading Three.js. */
export const canDrawStage = () => document.createElement('canvas').getContext('webgl2') !== null;
