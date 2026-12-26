import { CharacterDrawing } from './drawings';

/** Who keeps a player company on a page that is only a message. */
export function Mascot({ face }: { face: 'happy' | 'sad' }) {
  return <CharacterDrawing look={{ colour: 'cyan', hat: 'party', face }} className="h-44" />;
}
