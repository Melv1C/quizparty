import type { ThemeQuestion } from './theme-question';

export const CINEMA: ThemeQuestion[] = [
  {
    type: 'choice',
    text: 'Dans « Le Roi lion », comment s’appelle le père de Simba ?',
    choices: ['Mufasa', 'Scar', 'Rafiki', 'Zazu'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Scar, le frère de Mufasa, le tue pour prendre son trône. Rafiki est le singe, et Zazu l’oiseau.',
  },
  {
    type: 'text',
    text: 'Quel pirate Johnny Depp joue-t-il dans « Pirates des Caraïbes » ?',
    rightAnswer: 'Jack Sparrow',
    variants: ['Sparrow', 'Capitaine Sparrow', 'Capitaine Jack Sparrow'],
    nearMisses: ['Will Turner', 'Barbossa', 'Davy Jones'],
    difficulty: 'easy',
    explanation:
      '« Sparrow » veut dire « moineau » en anglais. Ce pirate veut récupérer son navire, le Black Pearl, que Barbossa lui a pris.',
  },
  {
    type: 'choice',
    text: 'Qui a réalisé « Pulp Fiction » ?',
    choices: ['Martin Scorsese', 'Quentin Tarantino', 'David Fincher', 'Les frères Coen'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'C’est son deuxième film, après « Reservoir Dogs ». Il a gagné la Palme d’or au Festival de Cannes en 1994.',
  },
  {
    type: 'text',
    text: 'Quel acteur français a gagné un Oscar pour « The Artist » ?',
    rightAnswer: 'Jean Dujardin',
    variants: ['Dujardin'],
    nearMisses: ['Omar Sy', 'Vincent Cassel', 'Gérard Depardieu'],
    difficulty: 'medium',
    explanation:
      'Il y joue une star du muet dépassée par le cinéma parlant. C’est le premier Français à gagner l’Oscar du meilleur acteur.',
  },
  {
    type: 'choice',
    text: 'Quel film des frères Dardenne a gagné la Palme d’or en 1999 ?',
    choices: ['La Promesse', 'Le Fils', 'L’Enfant', 'Rosetta'],
    rightAnswer: 3,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Émilie Dequenne y joue une jeune fille prête à tout pour un travail. « L’Enfant » a aussi eu la Palme d’or, mais en 2005.',
  },
  {
    type: 'number',
    text: 'Combien d’Oscars « Le Seigneur des anneaux : Le Retour du roi » a-t-il gagnés ?',
    rightAnswer: 11,
    margin: 8,
    unit: 'Oscars',
    difficulty: 'hard',
    explanation:
      'Le film a gagné dans toutes les catégories où il était nommé. Il a égalé le record de « Ben-Hur » et de « Titanic ».',
  },
  {
    type: 'choice',
    text: 'Qui joue Jack dans « Titanic » ?',
    choices: ['Brad Pitt', 'Leonardo DiCaprio', 'Matt Damon', 'Keanu Reeves'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Il joue un dessinateur sans le sou, qui gagne son billet au poker et rencontre Rose, jouée par Kate Winslet.',
  },
  {
    type: 'choice',
    text: 'Comment s’appelle le bonhomme de neige de « La Reine des neiges » ?',
    choices: ['Sven', 'Kristoff', 'Olaf', 'Hans'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'C’est la magie d’Elsa qui lui donne vie. Sven est un renne, Kristoff est son maître, et Hans est un prince.',
  },
  {
    type: 'text',
    text: 'Quel ogre vert vit dans un marais, avec un âne pour ami ?',
    rightAnswer: 'Shrek',
    variants: [],
    nearMisses: ['Fiona', 'Hulk', 'Yoda'],
    difficulty: 'easy',
    explanation:
      'Des personnages de contes envahissent son marais. Pour le récupérer, il part chercher la princesse Fiona avec l’Âne.',
  },
  {
    type: 'text',
    text: 'Quel agent secret porte le matricule 007 ?',
    rightAnswer: 'James Bond',
    variants: ['Bond'],
    nearMisses: ['Jason Bourne', 'Ethan Hunt', 'OSS 117'],
    difficulty: 'easy',
    explanation:
      'Le double zéro veut dire qu’il a le droit de tuer. Il travaille pour le MI6, les services secrets britanniques.',
  },
  {
    type: 'choice',
    text: 'Qui a composé la musique de « Star Wars » ?',
    choices: ['John Williams', 'Hans Zimmer', 'Ennio Morricone', 'Danny Elfman'],
    rightAnswer: 0,
    otherThemes: ['Musique'],
    difficulty: 'medium',
    explanation: 'On lui doit aussi celles des « Dents de la mer » et du premier « Harry Potter ».',
  },
  {
    type: 'choice',
    text: 'Qui partage l’affiche de « La Grande Vadrouille » avec Louis de Funès ?',
    choices: ['Fernandel', 'Jean Gabin', 'Yves Montand', 'Bourvil'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'Il joue un peintre en bâtiment, et de Funès un chef d’orchestre. Pendant la guerre, ils aident des aviateurs anglais à fuir.',
  },
  {
    type: 'number',
    text: 'En quelle année le premier « Star Wars » est-il sorti ?',
    rightAnswer: 1977,
    margin: 15,
    otherThemes: ['Culture pop'],
    difficulty: 'medium',
    explanation:
      'Ce premier film raconte l’épisode IV. Les épisodes I à III, qui se passent avant, ne sont sortis qu’à partir de 1999.',
  },
  {
    type: 'text',
    text: 'Quel est le premier long métrage d’animation de Disney, sorti en 1937 ?',
    rightAnswer: 'Blanche-Neige et les Sept Nains',
    variants: ['Blanche-Neige', 'Blanche-Neige et les 7 nains'],
    nearMisses: ['Cendrillon', 'Pinocchio', 'Bambi'],
    difficulty: 'medium',
    explanation:
      'Avant lui, Disney ne faisait que des dessins animés courts. « Pinocchio » a suivi en 1940, et « Cendrillon » en 1950.',
  },
  {
    type: 'choice',
    text: 'Qui a réalisé « Parasite », Palme d’or en 2019 ?',
    choices: ['Park Chan-wook', 'Wong Kar-wai', 'Bong Joon-ho', 'Hirokazu Kore-eda'],
    rightAnswer: 2,
    difficulty: 'hard',
    explanation:
      'Ce Sud-Coréen y raconte comment une famille pauvre s’installe chez des riches. Le film a aussi eu l’Oscar du meilleur film.',
  },
  {
    type: 'choice',
    text: 'Quel acteur joue le tueur de « C’est arrivé près de chez vous » ?',
    choices: ['François Damiens', 'Benoît Poelvoorde', 'Olivier Gourmet', 'Bouli Lanners'],
    rightAnswer: 1,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Une équipe de tournage y suit un tueur bavard. Poelvoorde a réalisé ce film de 1992 avec Rémy Belvaux et André Bonzel.',
  },
  {
    type: 'number',
    text: 'En quelle année les frères Lumière ont-ils donné leur première séance publique payante ?',
    rightAnswer: 1895,
    margin: 30,
    difficulty: 'hard',
    explanation:
      'C’était le 28 décembre, à Paris. Les 33 spectateurs payants ont vu dix petits films, dont « La Sortie de l’usine Lumière ».',
  },
  {
    type: 'number',
    text: 'En quelle année « E.T., l’extra-terrestre » est-il sorti ?',
    rightAnswer: 1982,
    margin: 15,
    difficulty: 'hard',
    explanation:
      'Steven Spielberg l’a tourné juste après le premier « Indiana Jones », sorti en 1981, et bien avant « Jurassic Park », en 1993.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : dans « Star Wars », Dark Vador dit : « Luke, je suis ton père. »',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    otherThemes: ['Culture pop'],
    difficulty: 'hard',
    explanation:
      'Luke croit que Vador a tué son père. Vador lui répond : « Non, je suis ton père. » Il ne dit pas « Luke » !',
  },
  {
    type: 'choice',
    text: 'Quel poisson est Nemo, dans « Le Monde de Nemo » ?',
    choices: ['Un poisson-chat', 'Un poisson-lune', 'Un poisson-ange', 'Un poisson-clown'],
    rightAnswer: 3,
    otherThemes: ['Animaux'],
    difficulty: 'easy',
    explanation:
      'Nemo en a les rayures orange et blanches. Comme tous les siens, il vit dans une anémone de mer, sans craindre ses piqûres.',
  },
  {
    type: 'choice',
    text: 'Quel acteur joue Forrest Gump ?',
    choices: ['Robin Williams', 'Kevin Costner', 'Tom Hanks', 'Bill Murray'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Ce rôle lui a valu l’Oscar du meilleur acteur en 1995, un an après celui qu’il avait reçu pour « Philadelphia ».',
  },
  {
    type: 'number',
    text: 'Combien de tickets d’or sont cachés dans « Charlie et la Chocolaterie » ?',
    rightAnswer: 5,
    margin: 4,
    unit: 'tickets',
    otherThemes: ['Livres et BD'],
    difficulty: 'easy',
    explanation:
      'Il y en a un par enfant : Charlie, Augustus, Veruca, Violette et Mike. Chacun gagne une visite de l’usine de Willy Wonka.',
  },
  {
    type: 'choice',
    text: 'Quel film belge de 2006 réunit François Damiens et Marion Cotillard ?',
    choices: ['Dikkenek', 'Eldorado', 'Cowboy', 'Bullhead'],
    rightAnswer: 0,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation: 'Son titre veut dire « gros cou » : un vantard, à Bruxelles.',
  },
  {
    type: 'number',
    text: 'Combien d’images défilent chaque seconde dans un film classique ?',
    rightAnswer: 24,
    margin: 20,
    unit: 'images',
    difficulty: 'medium',
    explanation:
      'C’est la norme depuis le cinéma parlant : il fallait une vitesse fixe, et assez rapide pour que le son soit bon.',
  },
  {
    type: 'text',
    text: 'Quel réalisateur japonais a créé « Mon voisin Totoro » ?',
    rightAnswer: 'Hayao Miyazaki',
    variants: ['Miyazaki'],
    nearMisses: ['Isao Takahata', 'Makoto Shinkai', 'Akira Kurosawa'],
    difficulty: 'medium',
    explanation:
      'Il a sorti ce film en 1988, avec le studio Ghibli, qu’il avait cofondé trois ans plus tôt. Totoro en est devenu le logo.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : « Toy Story 2 » a failli disparaître, effacé par erreur des ordinateurs de Pixar.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'Une commande a effacé les fichiers, et la sauvegarde ne marchait pas. Par chance, une employée avait une copie chez elle.',
  },
  {
    type: 'choice',
    text: 'Avec quoi a-t-on fait le sang de la scène de la douche, dans « Psychose » ?',
    choices: ['Du ketchup', 'Du sirop de chocolat', 'De la peinture', 'Du jus de tomate'],
    rightAnswer: 1,
    otherWordings: [
      'Du sirop',
      'Du chocolat',
      'Du chocolat fondu',
      'Sauce au chocolat',
      'Coulis de chocolat',
    ],
    otherThemes: ['Insolite'],
    difficulty: 'hard',
    explanation: 'Le film est en noir et blanc : seule comptait la bonne nuance de gris.',
  },
  {
    type: 'number',
    text: 'Combien de figurants a-t-on réunis pour les funérailles dans le film « Gandhi » ?',
    rightAnswer: 300_000,
    margin: 250_000,
    unit: 'figurants',
    difficulty: 'hard',
    explanation:
      'On a tourné la scène à Delhi le 31 janvier 1981, 33 ans jour pour jour après les vraies funérailles : la foule est venue.',
  },
  {
    type: 'text',
    text: 'Quelle cinéaste bruxelloise a réalisé « Jeanne Dielman », en 1975 ?',
    rightAnswer: 'Chantal Akerman',
    variants: ['Akerman'],
    nearMisses: ['Agnès Varda', 'Marion Hänsel'],
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Son film montre trois jours d’une veuve, chez elle, à Bruxelles. En 2022, des critiques l’ont élu meilleur film de l’histoire.',
  },
  {
    type: 'choice',
    text: 'Quel animal est Rémy, le petit cuisinier de « Ratatouille » ?',
    choices: ['Une souris', 'Un rat', 'Un hérisson', 'Une taupe'],
    rightAnswer: 1,
    otherThemes: ['Animaux', 'Cuisine'],
    difficulty: 'easy',
    explanation:
      'Un rat fait fuir tout le monde d’une cuisine : c’est toute l’idée du film. Et le mot « ratatouille » commence par « rat ».',
  },
  {
    type: 'choice',
    text: 'Quelle voiture voyage dans le temps dans « Retour vers le futur » ?',
    choices: ['Une Cadillac', 'Une Mustang', 'Une DeLorean', 'Une Corvette'],
    rightAnswer: 2,
    otherThemes: ['Culture pop'],
    difficulty: 'easy',
    explanation:
      'Ses portes papillon lui donnent un air de vaisseau spatial : en 1955, des fermiers la prennent pour un engin extraterrestre.',
  },
  {
    type: 'text',
    text: 'Dans quel film français Omar Sy s’occupe-t-il d’un riche tétraplégique ?',
    rightAnswer: 'Intouchables',
    variants: [],
    nearMisses: ['Samba', 'Bienvenue chez les Ch’tis', 'Lupin'],
    difficulty: 'easy',
    explanation:
      'Le film s’inspire d’une histoire vraie, celle de Philippe Pozzo di Borgo et d’Abdel Sellou.',
  },
  {
    type: 'number',
    text: 'Combien de minutes dure « Titanic », le film de James Cameron ?',
    rightAnswer: 194,
    margin: 90,
    unit: 'minutes',
    difficulty: 'easy',
    explanation:
      'Ça fait 3 heures et 14 minutes. Le vrai paquebot, lui, a coulé en 2 heures et 40 minutes environ.',
  },
  {
    type: 'choice',
    text: 'Quel héros de film dit « Hasta la vista, baby » ?',
    choices: ['Rambo', 'Terminator', 'RoboCop', 'Rocky'],
    rightAnswer: 1,
    otherThemes: ['Culture pop'],
    difficulty: 'easy',
    explanation:
      'Dans « Terminator 2 », le jeune John Connor lui apprend cette phrase. En espagnol, elle veut dire « à la prochaine ».',
  },
  {
    type: 'text',
    text: 'Quel archéologue de cinéma a une peur bleue des serpents ?',
    rightAnswer: 'Indiana Jones',
    variants: ['Indiana', 'Indy', 'Docteur Jones', 'Dr Jones'],
    nearMisses: ['Lara Croft', 'Benjamin Gates', 'Alan Grant'],
    difficulty: 'easy',
    explanation:
      'Adolescent, il est tombé dans une caisse pleine de serpents : on le voit au début de « La Dernière Croisade ».',
  },
  {
    type: 'number',
    text: 'Environ combien de mois Forrest Gump passe-t-il à courir à travers les États-Unis ?',
    rightAnswer: 38,
    margin: 25,
    unit: 'mois',
    difficulty: 'easy',
    explanation:
      'Forrest s’arrête après 3 ans, 2 mois, 14 jours et 16 heures : ça fait un peu plus de 38 mois.',
  },
  {
    type: 'text',
    text: 'Quel jouet de « Toy Story » crie « Vers l’infini et au-delà ! » ?',
    rightAnswer: 'Buzz l’Éclair',
    variants: ['Buzz', 'Buzz Lightyear'],
    nearMisses: ['Woody', 'Rex', 'Zurg'],
    difficulty: 'easy',
    explanation:
      'Il se prend pour un vrai ranger de l’espace. Son nom rend hommage à Buzz Aldrin, le deuxième homme sur la Lune.',
  },
  {
    type: 'choice',
    text: 'Dans « Matrix », de quelle couleur est la pilule que Neo avale ?',
    choices: ['Rouge', 'Bleue', 'Verte', 'Blanche'],
    rightAnswer: 0,
    otherThemes: ['Culture pop'],
    difficulty: 'easy',
    explanation:
      'La rouge lui montre la vérité sur la Matrice. La bleue lui aurait fait tout oublier et reprendre sa vie d’avant.',
  },
  {
    type: 'number',
    text: 'Quel âge a Kevin dans le premier « Maman, j’ai raté l’avion ! » ?',
    rightAnswer: 8,
    margin: 5,
    unit: 'ans',
    difficulty: 'easy',
    explanation:
      'Kevin est le petit dernier de cinq enfants. Macaulay Culkin, qui le joue, avait 9 ans pendant le tournage.',
  },
  {
    type: 'choice',
    text: 'Qui joue le Joker dans « The Dark Knight » ?',
    choices: ['Heath Ledger', 'Joaquin Phoenix', 'Jack Nicholson', 'Jared Leto'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Il a gagné l’Oscar en 2009, un an après sa mort. Jack Nicholson a joué le Joker en 1989, et Joaquin Phoenix en 2019.',
  },
  {
    type: 'choice',
    text: 'Dans quelle ville gagne-t-on un Ours d’or ?',
    choices: ['Venise', 'Locarno', 'Berlin', 'Cannes'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'L’ours est l’emblème de Berlin. À Venise, le grand prix est un lion, à Locarno un léopard, et à Cannes une palme.',
  },
  {
    type: 'number',
    text: 'Combien d’acteurs ont joué James Bond dans la série officielle, de 1962 à 2021 ?',
    rightAnswer: 6,
    margin: 4,
    unit: 'acteurs',
    difficulty: 'medium',
    explanation:
      'Dans l’ordre : Sean Connery, George Lazenby, Roger Moore, Timothy Dalton, Pierce Brosnan et Daniel Craig.',
  },
  {
    type: 'text',
    text: 'Quel pays africain imaginaire est le royaume de Black Panther ?',
    rightAnswer: 'Le Wakanda',
    variants: [],
    nearMisses: ['Zamunda', 'Le Rwanda', 'L’Ouganda'],
    otherThemes: ['Culture pop'],
    difficulty: 'medium',
    explanation:
      'Son roi, T’Challa, porte le costume de Black Panther. Un métal rare, le vibranium, a rendu ce pays très avancé.',
  },
  {
    type: 'choice',
    text: 'Dans « Jurassic Park », dans quoi trouve-t-on l’ADN des dinosaures ?',
    choices: ['Un moustique', 'Un œuf', 'Une dent', 'Un os'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Il avait piqué un dinosaure, puis était resté pris dans la résine d’un arbre, qui est devenue de l’ambre.',
  },
  {
    type: 'text',
    text: 'Quelle actrice joue Amélie Poulain ?',
    rightAnswer: 'Audrey Tautou',
    variants: ['Tautou'],
    nearMisses: ['Marion Cotillard', 'Audrey Hepburn', 'Mélanie Laurent'],
    difficulty: 'medium',
    explanation:
      'Amélie est une serveuse de Montmartre qui aide les gens en secret. Le film de Jean-Pierre Jeunet est sorti en 2001.',
  },
  {
    type: 'choice',
    text: 'Qui a réalisé « Inception » ?',
    choices: ['Ridley Scott', 'David Fincher', 'Christopher Nolan', 'Denis Villeneuve'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'Dans ce film de 2010, des voleurs entrent dans les rêves des gens. Nolan a aussi réalisé « The Dark Knight » et « Interstellar ».',
  },
  {
    type: 'number',
    text: 'Environ combien de millions d’entrées « Bienvenue chez les Ch’tis » a-t-il faites en France ?',
    rightAnswer: 20,
    margin: 12,
    unit: 'millions',
    difficulty: 'medium',
    explanation:
      'C’est le film français le plus vu en France, juste devant « Intouchables ». Seul « Titanic », un film américain, a fait mieux.',
  },
  {
    type: 'text',
    text: 'Quel vagabond à la canne et au chapeau melon Charlie Chaplin a-t-il joué ?',
    rightAnswer: 'Charlot',
    variants: ['The Tramp'],
    nearMisses: ['Buster Keaton', 'Laurel', 'Hardy'],
    difficulty: 'medium',
    explanation:
      'En anglais, il s’appelle « The Tramp », « le vagabond ». Chaplin l’a joué de 1914 aux « Temps modernes », en 1936.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : plusieurs lions ont joué le lion des génériques de la MGM.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Animaux'],
    difficulty: 'medium',
    explanation:
      'Slats a ouvert les films muets dès 1924, Jackie a rugi à partir de 1928, et Leo a pris sa place en 1957.',
  },
  {
    type: 'choice',
    text: 'Quel réalisateur belge a tourné « Le Huitième Jour » ?',
    choices: ['Luc Dardenne', 'Joachim Lafosse', 'Lucas Belvaux', 'Jaco Van Dormael'],
    rightAnswer: 3,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Il avait déjà tourné « Toto le héros ». Ce film de 1996 a valu un prix à Cannes à Daniel Auteuil et Pascal Duquenne.',
  },
  {
    type: 'choice',
    text: 'Quelle réalisatrice a été la première à gagner la Palme d’or ?',
    choices: ['Sofia Coppola', 'Jane Campion', 'Julia Ducournau', 'Agnès Varda'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'C’était en 1993, pour « La Leçon de piano ». Julia Ducournau a été la deuxième, en 2021, avec « Titane ».',
  },
  {
    type: 'number',
    text: 'En quelle année a eu lieu la toute première cérémonie des Oscars ?',
    rightAnswer: 1929,
    margin: 25,
    difficulty: 'hard',
    explanation:
      'La cérémonie récompensait des films de 1927 et 1928. L’Académie qui remet les Oscars n’existait que depuis deux ans.',
  },
  {
    type: 'text',
    text: 'Quel cinéaste a envoyé une fusée dans l’œil de la Lune, en 1902 ?',
    rightAnswer: 'Georges Méliès',
    variants: ['Méliès'],
    nearMisses: ['Louis Lumière', 'Charles Pathé', 'Jean Cocteau'],
    difficulty: 'hard',
    explanation:
      'C’est l’image la plus célèbre de son film « Le Voyage dans la Lune ». Cet ancien magicien a inventé beaucoup de trucages.',
  },
  {
    type: 'choice',
    text: 'Dans « Citizen Kane », qu’est-ce que « Rosebud » ?',
    choices: ['Un cheval', 'Un bateau', 'Une poupée', 'Une luge'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      '« Rosebud » est le dernier mot de Kane. C’est le nom peint sur la luge de son enfance, quand il était encore heureux.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : Alfred Hitchcock a gagné l’Oscar du meilleur réalisateur.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Hitchcock a été nommé cinq fois, sans jamais gagner. En 1968, il a seulement reçu un prix d’honneur pour sa carrière.',
  },
  {
    type: 'choice',
    text: 'Qu’est-ce que le « Wilhelm », présent dans des centaines de films ?',
    choices: ['Un coup de feu', 'Un cri', 'Un rire', 'Un orage'],
    rightAnswer: 1,
    otherWordings: [
      'Des cris',
      'Un cri de douleur',
      'Un cri d’homme',
      'Un hurlement',
      'Un son',
      'Un bruit',
      'Un bruitage',
      'Un effet sonore',
    ],
    difficulty: 'hard',
    explanation:
      'On l’a enregistré en 1951, puis réutilisé partout. Wilhelm est un soldat de western, qui le pousse en recevant une flèche.',
  },
  {
    type: 'number',
    text: 'Sur combien d’années le tournage du film « Boyhood » s’est-il étalé ?',
    rightAnswer: 12,
    margin: 10,
    unit: 'ans',
    difficulty: 'hard',
    explanation:
      'Le film suit un garçon de 6 à 18 ans, avec le même acteur : l’équipe se retrouvait quelques jours par an.',
  },
  {
    type: 'text',
    text: 'Quelle star d’Hollywood a breveté, en 1942, une technique radio proche de celle du Bluetooth ?',
    rightAnswer: 'Hedy Lamarr',
    variants: ['Lamarr'],
    nearMisses: ['Greta Garbo', 'Marlene Dietrich', 'Ava Gardner'],
    otherThemes: ['Sciences'],
    difficulty: 'hard',
    explanation:
      'Elle voulait guider des torpilles sans brouillage : le signal saute d’une fréquence à l’autre, comme celui du Bluetooth.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : « Le Magicien d’Oz » est le premier film en couleurs.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Ce film date de 1939. Dès 1935, « Becky Sharp » était déjà tourné en entier avec le même procédé, le Technicolor.',
  },
  {
    type: 'choice',
    text: 'Dans « Jurassic Park », quel animal en plein accouplement a prêté sa voix aux vélociraptors ?',
    choices: ['L’âne', 'Le cochon', 'La tortue', 'Le chameau'],
    rightAnswer: 2,
    otherWordings: ['Tortue géante', 'Tortue terrestre'],
    otherThemes: ['Animaux'],
    difficulty: 'hard',
    explanation:
      'Ses cris servent d’aboiements aux raptors. Et l’accouplement peut durer longtemps : facile à enregistrer !',
  },
  {
    type: 'choice',
    text: 'Dans « Terminator 2 », quel aliment fait le bruit du robot qui traverse des barreaux ?',
    choices: ['De la gelée', 'Du ketchup', 'Du chocolat fondu', 'De la pâtée pour chien'],
    rightAnswer: 3,
    otherWordings: [
      'De la pâtée',
      'De la nourriture de chien',
      'De la pâtée pour chat',
      'Pâtée pour chien',
      'Pâtée',
      'Nourriture pour chien',
    ],
    difficulty: 'hard',
    explanation:
      'Quand elle sort lentement de la boîte, elle fait un bruit de succion, parfait pour un robot en métal liquide.',
  },
  {
    type: 'choice',
    text: 'De quel personnage vient le masque du tueur, dans « Halloween » ?',
    choices: ['Frankenstein', 'Le capitaine Kirk', 'Superman', 'Le Joker'],
    rightAnswer: 1,
    otherWordings: ['Kirk', 'James Kirk', 'James T. Kirk', 'William Shatner'],
    otherThemes: ['Séries et télé'],
    difficulty: 'hard',
    explanation:
      'L’équipe a acheté un masque bon marché du héros de « Star Trek », puis l’a peint en blanc et a agrandi les yeux.',
  },
  {
    type: 'choice',
    text: 'Au cinéma, avec quel légume imite-t-on souvent le bruit des os brisés ?',
    choices: ['Le céleri', 'Le poireau', 'L’endive', 'Le radis'],
    rightAnswer: 0,
    otherWordings: ['Une branche de céleri', 'Le céleri en branche'],
    difficulty: 'medium',
    explanation:
      'Ses tiges sont pleines d’eau et de fibres : quand on les casse d’un coup, elles craquent un peu comme des os.',
  },
  {
    type: 'choice',
    text: 'Dans « Psychose », que poignardait-on pour faire le bruit du couteau, sous la douche ?',
    choices: ['Un melon', 'Un oreiller', 'Un sac de sable', 'Une citrouille'],
    rightAnswer: 0,
    otherWordings: ['De la viande', 'Un steak', 'Du bœuf', 'Un morceau de viande', 'Viande'],
    difficulty: 'medium',
    explanation:
      'Hitchcock a écouté plusieurs melons, les yeux fermés. Il a choisi un casaba, au son bien sourd, et on y a ajouté du bœuf.',
  },
];
