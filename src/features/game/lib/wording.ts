/** A place in the ranking: "1er", "2e". */
export const ordinalOf = (place: number) => (place === 1 ? '1er' : `${place}e`);

/** How every screen announces the last question. */
export const LAST_QUESTION = 'Dernière question : elle compte double !';
