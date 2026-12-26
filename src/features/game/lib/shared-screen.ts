/** What the players who are together look at: a game without a TV is on the screen of one of them. */
export const sharedScreen = ({ hasTv }: { hasTv: boolean }) => (hasTv ? 'la télé' : 'l’écran');
