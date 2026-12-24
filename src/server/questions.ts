import type { Question } from '@/features/game/lib/engine';

/** The questions of the games. The answers must never reach a browser before the reveal. */
export const QUESTIONS: Question[] = [
  {
    type: 'choice',
    text: 'Quel animal a des empreintes digitales presque identiques à celles de l’homme ?',
    choices: ['Le raton laveur', 'Le koala', 'Le castor', 'Le panda'],
    rightAnswer: 1,
    theme: 'Animaux',
    funFact: 'Même au microscope, on peut confondre ses empreintes avec les nôtres.',
  },
  {
    type: 'choice',
    text: 'Combien de cœurs a une pieuvre ?',
    choices: ['Un', 'Deux', 'Huit', 'Trois'],
    rightAnswer: 3,
    theme: 'Animaux',
    funFact: 'Deux pompent le sang vers les branchies, le troisième vers le reste du corps.',
  },
  {
    type: 'choice',
    text: 'Quelle est la capitale de l’Australie ?',
    choices: ['Canberra', 'Sydney', 'Melbourne', 'Perth'],
    rightAnswer: 0,
    theme: 'Géographie',
    funFact:
      'La ville a été construite pour départager Sydney et Melbourne, qui voulaient toutes deux le titre.',
  },
  {
    type: 'choice',
    text: 'Quelle planète tourne sur elle-même le plus vite ?',
    choices: ['La Terre', 'Mars', 'Jupiter', 'Vénus'],
    rightAnswer: 2,
    theme: 'Sciences',
    funFact: 'Une journée y dure moins de dix heures.',
  },
  {
    type: 'choice',
    text: 'Quel instrument Adolphe Sax a-t-il inventé ?',
    choices: ['La trompette', 'Le saxophone', 'L’accordéon', 'Le trombone'],
    rightAnswer: 1,
    theme: 'Musique',
    funFact: 'Adolphe Sax est né à Dinant, en Belgique, et il a breveté son instrument en 1846.',
  },
  {
    type: 'number',
    text: 'En quelle année la tour Eiffel a-t-elle été inaugurée ?',
    rightAnswer: 1889,
    theme: 'Histoire',
    funFact: 'Elle devait être démontée après vingt ans, mais ses antennes l’ont sauvée.',
  },
  {
    type: 'number',
    text: 'Combien de marches mènent au sommet de la butte du Lion, à Waterloo ?',
    rightAnswer: 226,
    unit: 'marches',
    theme: 'Géographie',
    funFact: 'Le lion qui t’attend en haut pèse 28 tonnes.',
  },
  {
    type: 'number',
    text: 'À quelle température, arrondie au degré, le mercure gèle-t-il ?',
    rightAnswer: -39,
    unit: '°C',
    theme: 'Sciences',
    funFact: 'C’est le seul métal liquide à 20 °C.',
  },
  {
    type: 'number',
    text: 'Quelle est la longueur exacte d’un marathon ?',
    rightAnswer: 42.195,
    unit: 'km',
    theme: 'Sport',
    funFact:
      'Cette distance vient des Jeux de Londres, en 1908 : le départ était au château de Windsor.',
  },
  {
    type: 'number',
    text: 'Combien de touches a un piano classique ?',
    rightAnswer: 88,
    unit: 'touches',
    theme: 'Musique',
    funFact: 'Il y a 52 touches blanches et 36 noires.',
  },
];
