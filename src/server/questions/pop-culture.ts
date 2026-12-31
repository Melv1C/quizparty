import type { ThemeQuestion } from './theme-question';

export const POP_CULTURE: ThemeQuestion[] = [
  {
    type: 'text',
    text: 'Quel plombier moustachu est la mascotte de Nintendo ?',
    rightAnswer: 'Mario',
    variants: ['Super Mario', 'Mario Bros', 'Super Mario Bros'],
    nearMisses: ['Luigi', 'Bowser', 'Sonic'],
    difficulty: 'easy',
    explanation:
      'Il est né en 1981, dans « Donkey Kong ». Sa moustache et sa casquette évitaient de dessiner une bouche et des cheveux.',
  },
  {
    type: 'choice',
    text: 'De quel pays vient la marque Lego ?',
    choices: ['D’Allemagne', 'Du Danemark', 'Des Pays-Bas', 'De Suède'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      '« Lego » vient de « leg godt », « joue bien » en danois. Un menuisier, Ole Kirk Christiansen, a créé l’entreprise en 1932.',
  },
  {
    type: 'number',
    text: 'En quelle année le premier iPhone est-il sorti ?',
    rightAnswer: 2007,
    margin: 12,
    otherThemes: ['Sciences'],
    difficulty: 'medium',
    explanation:
      'Steve Jobs a présenté l’iPhone en janvier, et il est sorti en juin aux États-Unis. Le premier téléphone Android date de 2008.',
  },
  {
    type: 'choice',
    text: 'Quelle star a créé la marque de maquillage Fenty Beauty ?',
    choices: ['Kylie Jenner', 'Lady Gaga', 'Beyoncé', 'Rihanna'],
    rightAnswer: 3,
    otherThemes: ['Musique'],
    difficulty: 'medium',
    explanation:
      'Elle s’appelle Robyn Rihanna Fenty. Sa marque, lancée en 2017, proposait dès le début 40 teintes de fond de teint.',
  },
  {
    type: 'text',
    text: 'Quel Pokémon jaune accompagne Sacha dans le dessin animé ?',
    rightAnswer: 'Pikachu',
    variants: [],
    nearMisses: ['Raichu', 'Pichu', 'Psykokwak'],
    otherThemes: ['Séries et télé'],
    difficulty: 'easy',
    explanation:
      'Cette souris électrique est son premier Pokémon. En japonais, « pika » évoque une étincelle, et « chu » le cri d’une souris.',
  },
  {
    type: 'choice',
    text: 'Quel animal est le logo de Lacoste ?',
    choices: ['Un crocodile', 'Un puma', 'Un caméléon', 'Un lézard'],
    rightAnswer: 0,
    otherThemes: ['Animaux'],
    difficulty: 'easy',
    explanation:
      '« Le Crocodile » était le surnom de René Lacoste, champion de tennis des années 1920 et fondateur de la marque.',
  },
  {
    type: 'number',
    text: 'Combien de faces a un Rubik’s Cube ?',
    rightAnswer: 6,
    margin: 3,
    unit: 'faces',
    difficulty: 'easy',
    explanation:
      'Un cube a toujours six faces. Ici, il y en a une par couleur, et chacune montre neuf petits carrés : 54 en tout.',
  },
  {
    type: 'choice',
    text: 'Quelle race de chien voit-on sur le célèbre mème « Doge » ?',
    choices: ['Un shiba inu', 'Un akita inu', 'Un corgi', 'Un husky'],
    rightAnswer: 0,
    otherThemes: ['Animaux'],
    difficulty: 'medium',
    explanation:
      'La chienne de la photo s’appelait Kabosu. L’akita inu, un autre chien japonais, lui ressemble, mais il est bien plus grand.',
  },
  {
    type: 'text',
    text: 'Quel chanteur sud-coréen a fait danser le monde sur « Gangnam Style » ?',
    rightAnswer: 'Psy',
    variants: [],
    nearMisses: ['G-Dragon', 'Rain', 'BTS'],
    otherThemes: ['Musique'],
    difficulty: 'medium',
    explanation:
      'Il s’y moque de Gangnam, un quartier chic de Séoul. En 2012, son clip a été le premier à dépasser un milliard de vues sur YouTube.',
  },
  {
    type: 'choice',
    text: 'Comment s’appellent les fans de Taylor Swift ?',
    choices: ['Les Taylories', 'Les Swifters', 'Les Swifties', 'Les Tayloristes'],
    rightAnswer: 2,
    otherThemes: ['Musique'],
    difficulty: 'easy',
    explanation:
      'C’est « Swift » avec « -ie », une terminaison affectueuse en anglais. Taylor Swift a même déposé ce nom comme marque.',
  },
  {
    type: 'number',
    text: 'Combien de Pokémon différents compte la toute première génération ?',
    rightAnswer: 151,
    margin: 80,
    unit: 'Pokémon',
    difficulty: 'hard',
    explanation:
      'Les jeux en montraient 150, de Bulbizarre à Mewtwo. Le 151e, Mew, a été ajouté en secret juste avant leur sortie.',
  },
  {
    type: 'choice',
    text: 'De quelle couleur est Clyde, l’un des fantômes de « Pac-Man » ?',
    choices: ['Rouge', 'Orange', 'Rose', 'Bleu'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Blinky est rouge, Pinky est rose et Inky est bleu clair. Clyde, lui, fait demi-tour quand il s’approche trop de toi.',
  },
  {
    type: 'text',
    text: 'Quelle héroïne de jeu vidéo Angelina Jolie joue-t-elle au cinéma ?',
    rightAnswer: 'Lara Croft',
    variants: ['Lara', 'Croft'],
    nearMisses: ['Samus Aran', 'Jill Valentine'],
    otherThemes: ['Cinéma'],
    difficulty: 'medium',
    explanation:
      'Cette archéologue est l’héroïne de « Tomb Raider », un jeu sorti en 1996. Le premier film date de 2001.',
  },
  {
    type: 'choice',
    text: 'Quel était le premier nom du moteur de recherche Google ?',
    choices: ['PageRank', 'AltaVista', 'WebCrawler', 'BackRub'],
    rightAnswer: 3,
    otherWordings: [],
    otherThemes: ['Sciences'],
    difficulty: 'hard',
    explanation:
      'Il vient des « backlinks », les liens vers une page : plus elle en a, mieux elle est classée. C’est la méthode PageRank.',
  },
  {
    type: 'number',
    text: 'En quelle année a-t-on mis en ligne la toute première vidéo sur YouTube ?',
    rightAnswer: 2005,
    margin: 10,
    difficulty: 'hard',
    explanation:
      'Le 23 avril, Jawed Karim, un des fondateurs, s’est filmé devant les éléphants d’un zoo. La vidéo dure moins de 20 secondes.',
  },
  {
    type: 'choice',
    text: 'Quelle langue inventée parlent « Les Sims » ?',
    choices: ['Le simsois', 'Le simlish', 'Le klingon', 'La novlangue'],
    rightAnswer: 1,
    otherThemes: ['Mots et expressions'],
    difficulty: 'hard',
    explanation:
      'Ce nom mélange « Sim » et « English ». Ces mots sans vrai sens évitent de tout traduire, et de lasser les joueurs.',
  },
  {
    type: 'text',
    text: 'Comment s’appelle le héros que l’on joue dans « The Legend of Zelda » ?',
    rightAnswer: 'Link',
    variants: [],
    nearMisses: ['Zelda', 'Ganon', 'Epona'],
    difficulty: 'hard',
    explanation:
      'Beaucoup de gens l’appellent Zelda, mais Zelda, c’est la princesse. « Link » veut dire « lien » en anglais.',
  },
  {
    type: 'choice',
    text: 'Dans quelle ville belge est basé le studio du jeu « Baldur’s Gate 3 » ?',
    choices: ['À Gand', 'À Liège', 'À Louvain', 'À Anvers'],
    rightAnswer: 0,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Le studio s’appelle Larian, et le Belge Swen Vincke le dirige. Le jeu a reçu le prix du jeu de l’année 2023.',
  },
  {
    type: 'number',
    text: 'Combien de cases a le tour d’un plateau de Monopoly ?',
    rightAnswer: 40,
    margin: 20,
    unit: 'cases',
    difficulty: 'easy',
    explanation:
      'Il y a 22 rues, 4 gares, 2 compagnies, 6 cases Chance ou Caisse de communauté, 2 taxes et les 4 coins.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : c’est Coca-Cola qui a inventé le Père Noël en rouge.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    otherThemes: ['Mythes et légendes'],
    difficulty: 'medium',
    explanation:
      'Des dessins le montraient déjà en rouge au XIXe siècle. Les publicités de Coca-Cola, dès 1931, ont rendu cette image célèbre.',
  },
  {
    type: 'choice',
    text: 'Quel animal est Sonic, le héros de jeu vidéo ?',
    choices: ['Un renard', 'Un chat', 'Un hérisson', 'Un porc-épic'],
    rightAnswer: 2,
    otherThemes: ['Animaux'],
    difficulty: 'easy',
    explanation:
      'Il se roule en boule et attaque avec ses piquants. « Sonic » évoque la vitesse du son, car il court très vite.',
  },
  {
    type: 'text',
    text: 'Quelle célèbre poupée mannequin est née en 1959 ?',
    rightAnswer: 'Barbie',
    variants: [],
    nearMisses: ['Bratz', 'Sindy', 'Polly Pocket'],
    difficulty: 'easy',
    explanation:
      'Ruth Handler lui a donné le prénom de sa fille, Barbara. Son ami Ken porte celui de son fils, Kenneth.',
  },
  {
    type: 'text',
    text: 'Quel animal virtuel japonais fallait-il nourrir sur un petit écran, dès 1996 ?',
    rightAnswer: 'Le Tamagotchi',
    variants: [],
    nearMisses: ['Furby', 'Pokémon', 'Digimon'],
    difficulty: 'easy',
    explanation:
      'Son nom mélange « tamago », l’œuf en japonais, et « watch », la montre en anglais : l’animal sort d’un œuf à l’écran.',
  },
  {
    type: 'number',
    text: 'Combien de cartes chaque joueur reçoit-il au début d’une partie de Uno ?',
    rightAnswer: 7,
    margin: 4,
    unit: 'cartes',
    difficulty: 'easy',
    explanation:
      'Le premier qui pose toutes ses cartes gagne. Quand il ne t’en reste qu’une, tu cries « Uno » : « un » en espagnol et en italien.',
  },
  {
    type: 'choice',
    text: 'Quel animal est accroché aux sacs de la marque belge Kipling ?',
    choices: ['Un singe', 'Un tigre', 'Un ours', 'Un éléphant'],
    rightAnswer: 0,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'La marque, née à Anvers en 1987, porte le nom de Rudyard Kipling, l’auteur du « Livre de la jungle », plein de singes.',
  },
  {
    type: 'number',
    text: 'Combien de caractères au maximum pouvait compter un tweet au début de Twitter ?',
    rightAnswer: 140,
    margin: 100,
    unit: 'caractères',
    difficulty: 'medium',
    explanation: 'Un SMS en comptait 160 : on en gardait 20 pour le nom de l’utilisateur.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : d’après la marque qui l’a créée, Hello Kitty est née à Tokyo.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'D’après Sanrio, Hello Kitty est née près de Londres : dans les années 1970, l’Angleterre faisait rêver les Japonaises.',
  },
  {
    type: 'choice',
    text: 'Quel jeu vidéo raté Atari a-t-il enterré dans un désert américain, en 1983 ?',
    choices: ['Pong', 'Tetris', 'Donkey Kong', 'E.T.'],
    rightAnswer: 3,
    otherThemes: ['Insolite'],
    difficulty: 'hard',
    explanation:
      'Créé en cinq semaines environ pour Noël 1982, il a tellement déçu qu’Atari ne savait plus que faire des cartouches.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays le jeu « Angry Birds » a-t-il été créé ?',
    choices: ['En Suède', 'En Finlande', 'Au Japon', 'Au Canada'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Rovio, un studio d’Espoo, près d’Helsinki, a sorti ce jeu en 2009, après 51 autres et tout près de la faillite.',
  },
  {
    type: 'text',
    text: 'Quel ingénieur soviétique a créé le jeu « Tetris », dans les années 1980 ?',
    rightAnswer: 'Alexeï Pajitnov',
    variants: ['Pajitnov', 'Pazhitnov'],
    nearMisses: ['Mikhaïl Kalachnikov', 'Ernő Rubik', 'Shigeru Miyamoto'],
    difficulty: 'hard',
    explanation:
      'Il a créé le jeu à Moscou. « Tetris » mélange « tétra », quatre en grec, car chaque pièce a quatre carrés, et « tennis ».',
  },
  {
    type: 'choice',
    text: 'Quel petit jouet à trois branches tournait entre tous les doigts en 2017 ?',
    choices: ['Le yo-yo', 'Le diabolo', 'Le hand spinner', 'Le bilboquet'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Son roulement à billes frotte très peu : une pichenette suffit pour qu’il tourne une minute ou plus.',
  },
  {
    type: 'choice',
    text: 'Dans « Among Us », comment s’appelle le traître ?',
    choices: ['Le saboteur', 'L’espion', 'Le fantôme', 'L’imposteur'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'Il se fait passer pour un membre de l’équipage, et élimine les autres en secret. Eux votent pour le démasquer.',
  },
  {
    type: 'choice',
    text: 'Quel monstre vert explose dans « Minecraft » ?',
    choices: ['Le zombie', 'Le squelette', 'L’enderman', 'Le creeper'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'Il s’approche sans bruit, siffle, puis explose. Il est né d’un cochon raté : hauteur et longueur étaient inversées.',
  },
  {
    type: 'choice',
    text: 'Quel oiseau vert est la mascotte de Duolingo ?',
    choices: ['Un hibou', 'Un perroquet', 'Un colibri', 'Un toucan'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Il s’appelle Duo. Comme la chouette d’Athéna, la déesse grecque de la sagesse, le hibou est un symbole de savoir.',
  },
  {
    type: 'choice',
    text: 'Quel réseau social a un fantôme comme logo ?',
    choices: ['TikTok', 'Discord', 'WhatsApp', 'Snapchat'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation: 'Le fantôme rappellerait que les messages disparaissent une fois lus.',
  },
  {
    type: 'text',
    text: 'Dans quel jeu vidéo cent joueurs sautent-ils d’un bus volant ?',
    rightAnswer: 'Fortnite',
    variants: [],
    nearMisses: ['Minecraft', 'Roblox', 'Apex Legends'],
    difficulty: 'easy',
    explanation:
      'Le « bus de combat », porté par une montgolfière, les largue au-dessus d’une île. Le dernier survivant gagne.',
  },
  {
    type: 'text',
    text: 'Quel super-héros a été mordu par une araignée ?',
    rightAnswer: 'Spider-Man',
    variants: ['Peter Parker', 'L’homme-araignée'],
    nearMisses: ['Batman', 'Superman', 'Iron Man'],
    difficulty: 'easy',
    explanation:
      'Peter Parker, un lycéen, en a reçu la force et l’agilité de l’araignée. Stan Lee et Steve Ditko l’ont créé en 1962.',
  },
  {
    type: 'number',
    text: 'Combien de cartes compte un jeu classique, sans les jokers ?',
    rightAnswer: 52,
    margin: 30,
    unit: 'cartes',
    difficulty: 'easy',
    explanation:
      'Il y a quatre familles, pique, cœur, carreau et trèfle, avec 13 cartes chacune, de l’as au roi.',
  },
  {
    type: 'number',
    text: 'Combien de cases a un échiquier ?',
    rightAnswer: 64,
    margin: 35,
    unit: 'cases',
    difficulty: 'easy',
    explanation:
      'Il y a 8 rangées de 8 cases, la moitié claires et l’autre foncées. Au début, les pièces en occupent 32.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : Nintendo fabriquait des cartes à jouer bien avant les jeux vidéo.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Nintendo est née en 1889, à Kyoto, pour fabriquer des cartes japonaises. Ses jeux vidéo ne datent que des années 1970.',
  },
  {
    type: 'choice',
    text: 'Quel créateur met des semelles rouges sous ses chaussures ?',
    choices: ['Versace', 'Jimmy Choo', 'Louboutin', 'Prada'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'La semelle noire d’un de ses modèles lui semblait trop lourde. Il l’a peinte avec le vernis à ongles de son assistante.',
  },
  {
    type: 'choice',
    text: 'Quelle maison belge de sacs de luxe est plus vieille que la Belgique ?',
    choices: ['Delvaux', 'Hermès', 'Lancel', 'Longchamp'],
    rightAnswer: 0,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'Charles Delvaux l’a fondée à Bruxelles en 1829. La Belgique, elle, n’est devenue indépendante qu’en 1830.',
  },
  {
    type: 'choice',
    text: 'Quelle couleur n’existe pas sur un Rubik’s Cube classique ?',
    choices: ['Le violet', 'L’orange', 'Le blanc', 'Le jaune'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Chaque face a sa couleur : blanc, jaune, rouge, orange, bleu et vert. Ça fait six, et le violet n’en est pas.',
  },
  {
    type: 'choice',
    text: 'Dans quel jeu de société cherche-t-on qui a tué, avec quelle arme et dans quelle pièce ?',
    choices: ['Cluedo', 'Risk', 'Mastermind', 'Loup-garou'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Son nom mélange « clue », « indice » en anglais, et « ludo », « je joue » en latin. Un Anglais l’a inventé pendant la guerre.',
  },
  {
    type: 'text',
    text: 'Dans quelle ville vit Batman ?',
    rightAnswer: 'Gotham City',
    variants: ['Gotham'],
    nearMisses: ['Metropolis', 'New York', 'Smallville'],
    difficulty: 'medium',
    explanation:
      'Cette ville sombre et pleine de bandits est inventée. « Gotham » était déjà un surnom de New York au XIXe siècle.',
  },
  {
    type: 'text',
    text: 'Quel manga suit Luffy, un pirate au chapeau de paille ?',
    rightAnswer: 'One Piece',
    variants: [],
    nearMisses: ['Naruto', 'Dragon Ball', 'Bleach'],
    otherThemes: ['Livres et BD'],
    difficulty: 'medium',
    explanation:
      'C’est le nom du trésor que Luffy cherche, pour devenir le roi des pirates. Eiichiro Oda dessine ce manga depuis 1997.',
  },
  {
    type: 'number',
    text: 'Combien de lettres y a-t-il dans un sac de Scrabble français, avec les jokers ?',
    rightAnswer: 102,
    margin: 60,
    unit: 'lettres',
    difficulty: 'medium',
    explanation:
      'Il y a 100 lettres et 2 jokers. Le E est la plus fréquente, avec 15 jetons, car c’est la lettre la plus courante en français.',
  },
  {
    type: 'number',
    text: 'En quelle année la Game Boy est-elle sortie au Japon ?',
    rightAnswer: 1989,
    margin: 12,
    difficulty: 'medium',
    explanation:
      'La console est sortie le 21 avril, et en 1990 en Europe. Le jeu « Tetris », vendu avec elle chez nous, a aidé à son succès.',
  },
  {
    type: 'number',
    text: 'Combien de pierres d’Infinité Thanos cherche-t-il, dans « Avengers » ?',
    rightAnswer: 6,
    margin: 4,
    unit: 'pierres',
    otherThemes: ['Cinéma'],
    difficulty: 'medium',
    explanation:
      'Ce sont celles de l’Espace, de l’Esprit, de la Réalité, du Pouvoir, de l’Âme et du Temps.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : le signe @ a été inventé pour les e-mails.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Des marchands écrivaient déjà @ au XVIe siècle. Ray Tomlinson l’a choisi pour les e-mails en 1971, car il servait peu.',
  },
  {
    type: 'choice',
    text: 'Dans quelle ville ont étudié les « Six », des créateurs de mode belges ?',
    choices: ['Gand', 'Bruxelles', 'Anvers', 'Bruges'],
    rightAnswer: 2,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Ils sortent de l’Académie royale des beaux-arts d’Anvers. Dries Van Noten et Ann Demeulemeester en font partie.',
  },
  {
    type: 'choice',
    text: 'Qui a dessiné le logo « I love New York », avec un cœur rouge ?',
    choices: ['Andy Warhol', 'Milton Glaser', 'Keith Haring', 'Saul Bass'],
    rightAnswer: 1,
    otherThemes: ['Art et monuments'],
    difficulty: 'hard',
    explanation:
      'Ce graphiste new-yorkais l’a dessiné dans un taxi, en 1976, pour attirer les touristes dans une ville en crise.',
  },
  {
    type: 'choice',
    text: 'De quel pays vient le jeu vidéo « The Witcher » ?',
    choices: ['La Suède', 'Le Canada', 'La Tchéquie', 'La Pologne'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'CD Projekt, un studio de Varsovie, l’a tiré des romans d’un auteur polonais, Andrzej Sapkowski.',
  },
  {
    type: 'text',
    text: 'Quel jeu de rôle, né en 1974, a rendu célèbre le dé à vingt faces ?',
    rightAnswer: 'Donjons et Dragons',
    variants: ['Dungeons and Dragons', 'Dungeons & Dragons', 'D&D', 'DnD'],
    nearMisses: ['Warhammer', 'Magic', 'World of Warcraft'],
    difficulty: 'hard',
    explanation:
      'Gary Gygax et Dave Arneson l’ont créé. Quand ton héros tente une action, ce dé décide souvent si elle réussit.',
  },
  {
    type: 'text',
    text: 'Quelle styliste anglaise a rendu la minijupe célèbre dans les années 1960 ?',
    rightAnswer: 'Mary Quant',
    variants: ['Quant'],
    nearMisses: ['Vivienne Westwood', 'Coco Chanel', 'Twiggy'],
    difficulty: 'hard',
    explanation:
      'Elle la vendait dans sa boutique de Londres, et lui a donné le nom de sa voiture préférée, la Mini.',
  },
  {
    type: 'text',
    text: 'Quelle intelligence artificielle se moque de toi dans le jeu « Portal » ?',
    rightAnswer: 'GLaDOS',
    variants: [],
    nearMisses: ['HAL 9000', 'Cortana', 'Siri'],
    difficulty: 'hard',
    explanation:
      'Elle dirige les tests d’un laboratoire. Elle te promet un gâteau à la fin, mais « le gâteau est un mensonge ».',
  },
  {
    type: 'number',
    text: 'À quel niveau « Pac-Man » devient-il injouable, à cause d’un bug ?',
    rightAnswer: 256,
    margin: 200,
    difficulty: 'hard',
    explanation:
      'Le jeu compte les niveaux sur 8 bits, avec 255 pour maximum. Au suivant, la moitié de l’écran se remplit de symboles.',
  },
  {
    type: 'number',
    text: 'Combien de millions de façons y a-t-il d’assembler six briques Lego identiques de 2 sur 4 ?',
    rightAnswer: 915,
    margin: 700,
    unit: 'millions',
    difficulty: 'hard',
    explanation:
      'Avec deux briques, il y a déjà 24 façons, et chaque brique ajoutée multiplie les choix. Le total exact est 915 103 765.',
  },
  {
    type: 'number',
    text: 'Combien de dollars Nike a-t-il payés pour son logo, en 1971 ?',
    rightAnswer: 35,
    margin: 200,
    unit: 'dollars',
    difficulty: 'hard',
    explanation:
      'Carolyn Davidson, une étudiante, a dessiné ce logo pour 2 dollars de l’heure. Plus tard, Nike lui a offert des actions.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : des figurines Lego sont en orbite autour de Jupiter.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Sciences'],
    difficulty: 'hard',
    explanation:
      'Trois figurines voyagent sur la sonde Juno, arrivée en 2016 : Galilée, et les dieux romains Jupiter et Junon.',
  },
  {
    type: 'choice',
    text: 'Quel objet en panne a été la première vente d’eBay, en 1995 ?',
    choices: ['Un pointeur laser', 'Un grille-pain', 'Un baladeur', 'Une souris'],
    rightAnswer: 0,
    otherWordings: [
      'Un laser',
      'Un pointeur',
      'Un stylo laser',
      'Un crayon laser',
      'Une lampe laser',
      'Un pointeur laser cassé',
    ],
    difficulty: 'hard',
    explanation:
      'Pierre Omidyar, le fondateur, testait son site. L’acheteur a payé 14,83 dollars, car il collectionnait les pointeurs cassés !',
  },
  {
    type: 'choice',
    text: 'Que nettoyait-on avec la pâte à modeler Play-Doh, avant d’en faire un jouet ?',
    choices: ['L’argenterie', 'Le papier peint', 'Les tapis', 'Les chaussures'],
    rightAnswer: 1,
    otherWordings: ['Les murs', 'La suie', 'La tapisserie', 'Un mur'],
    difficulty: 'medium',
    explanation:
      'Le chauffage au charbon le couvrait de suie. Avec le gaz, la pâte ne servait plus, et une institutrice en a fait un jeu.',
  },
  {
    type: 'choice',
    text: 'Comment Walt Disney voulait-il d’abord appeler Mickey, d’après la légende ?',
    choices: ['Mortimer', 'Maxwell', 'Milton', 'Barnaby'],
    rightAnswer: 0,
    otherWordings: ['Mortimer Mouse', 'Mortimer la souris'],
    otherThemes: ['Cinéma'],
    difficulty: 'medium',
    explanation:
      'Sa femme, Lillian, trouvait ce nom trop pompeux, dit-on. Mortimer est devenu un rival de Mickey, dans un film de 1936.',
  },
  {
    type: 'choice',
    text: 'À quoi le frisbee doit-il son nom ?',
    choices: ['Un chien', 'Une marque de tartes', 'Une île', 'Un insecte'],
    rightAnswer: 1,
    otherWordings: [
      'Un moule à tarte',
      'Une tarte',
      'Une pâtisserie',
      'Une boulangerie',
      'Un pâtissier',
      'Un plat à tarte',
    ],
    otherThemes: ['Mots et expressions', 'Sport'],
    difficulty: 'hard',
    explanation:
      'Des étudiants se lançaient, dit-on, les moules vides de la Frisbie Pie Company. Pour le jouet, on a changé une lettre.',
  },
];
