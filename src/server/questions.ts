import type { Question } from '@/features/game/lib/engine';

/** The questions of the games. The answers must never reach a browser before the reveal. */
export const QUESTIONS: Question[] = [
  {
    text: 'Quel animal a des empreintes digitales presque identiques à celles de l’homme ?',
    choices: ['Le raton laveur', 'Le koala', 'Le castor', 'Le panda'],
    rightChoice: 1,
  },
  {
    text: 'Combien de cœurs a une pieuvre ?',
    choices: ['Un', 'Deux', 'Huit', 'Trois'],
    rightChoice: 3,
  },
  {
    text: 'Quelle est la capitale de l’Australie ?',
    choices: ['Canberra', 'Sydney', 'Melbourne', 'Perth'],
    rightChoice: 0,
  },
  {
    text: 'Quelle planète tourne sur elle-même le plus vite ?',
    choices: ['La Terre', 'Mars', 'Jupiter', 'Vénus'],
    rightChoice: 2,
  },
  {
    text: 'Quel instrument Adolphe Sax a-t-il inventé ?',
    choices: ['La trompette', 'Le saxophone', 'L’accordéon', 'Le trombone'],
    rightChoice: 1,
  },
];
