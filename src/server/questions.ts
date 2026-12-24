import type { Question } from '@/features/game/lib/engine';

/** The questions of the games. The answers must never reach a browser before the reveal. */
export const QUESTIONS: Question[] = [
  {
    text: 'Quel animal a des empreintes digitales presque identiques à celles de l’homme ?',
    choices: ['Le raton laveur', 'Le koala', 'Le castor', 'Le panda'],
    rightChoice: 1,
    theme: 'Animaux',
    funFact: 'Même au microscope, on peut confondre ses empreintes avec les nôtres.',
  },
  {
    text: 'Combien de cœurs a une pieuvre ?',
    choices: ['Un', 'Deux', 'Huit', 'Trois'],
    rightChoice: 3,
    theme: 'Animaux',
    funFact: 'Deux pompent le sang vers les branchies, le troisième vers le reste du corps.',
  },
  {
    text: 'Quelle est la capitale de l’Australie ?',
    choices: ['Canberra', 'Sydney', 'Melbourne', 'Perth'],
    rightChoice: 0,
    theme: 'Géographie',
    funFact:
      'La ville a été construite pour départager Sydney et Melbourne, qui voulaient toutes deux le titre.',
  },
  {
    text: 'Quelle planète tourne sur elle-même le plus vite ?',
    choices: ['La Terre', 'Mars', 'Jupiter', 'Vénus'],
    rightChoice: 2,
    theme: 'Sciences',
    funFact: 'Une journée y dure moins de dix heures.',
  },
  {
    text: 'Quel instrument Adolphe Sax a-t-il inventé ?',
    choices: ['La trompette', 'Le saxophone', 'L’accordéon', 'Le trombone'],
    rightChoice: 1,
    theme: 'Musique',
    funFact: 'Adolphe Sax est né à Dinant, en Belgique, et il a breveté son instrument en 1846.',
  },
];
