import { createContext } from 'react';

/** The name of the player who looks at this stage: nobody on the TV. */
export const MineContext = createContext<string | null>(null);
