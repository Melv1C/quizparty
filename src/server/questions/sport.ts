import type { ThemeQuestion } from './theme-question';

export const SPORT: ThemeQuestion[] = [
  {
    type: 'choice',
    text: 'Dans quel sport frappe-t-on un volant ?',
    choices: ['Le squash', 'Le padel', 'Le tennis de table', 'Le badminton'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'Le volant est un bouchon entouré de plumes ou de plastique. Dans les trois autres sports, on frappe une balle.',
  },
  {
    type: 'text',
    text: 'Dans quel sport Justine Henin et Kim Clijsters ont-elles été numéros un mondiales ?',
    rightAnswer: 'Le tennis',
    variants: [],
    nearMisses: ['Le badminton', 'Le tennis de table', 'Le padel'],
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'Clijsters, une Limbourgeoise, a pris la première place en août 2003. Henin, une Wallonne, l’a remplacée en octobre.',
  },
  {
    type: 'choice',
    text: 'De quelle couleur est le maillot du meilleur jeune au Tour de France ?',
    choices: ['Vert', 'À pois rouges', 'Blanc', 'Jaune'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'Il va au mieux classé des moins de 26 ans. Le jaune est pour le premier, le vert pour les points et les pois pour la montagne.',
  },
  {
    type: 'number',
    text: 'À quelle hauteur se trouve un panier de basket ?',
    rightAnswer: 3.05,
    margin: 1,
    unit: 'm',
    difficulty: 'medium',
    explanation:
      'Ça fait dix pieds : la hauteur du balcon où James Naismith a cloué les premiers paniers, des caisses de pêches, en 1891.',
  },
  {
    type: 'choice',
    text: 'Quelle ville a accueilli les Jeux olympiques d’été de 1920 ?',
    choices: ['Anvers', 'Amsterdam', 'Stockholm', 'Londres'],
    rightAnswer: 0,
    otherThemes: ['Belgique', 'Histoire'],
    difficulty: 'hard',
    explanation:
      'Elle a reçu les Jeux en hommage à la Belgique, qui avait beaucoup souffert pendant la Première Guerre mondiale.',
  },
  {
    type: 'text',
    text: 'Quel art martial brésilien ressemble à une danse et se pratique en musique ?',
    rightAnswer: 'La capoeira',
    variants: [],
    nearMisses: ['Le jiu-jitsu', 'La samba', 'Le krav-maga'],
    difficulty: 'hard',
    explanation:
      'Des esclaves africains l’ont créée au Brésil. On raconte qu’ils déguisaient leurs combats en danse devant leurs maîtres.',
  },
  {
    type: 'choice',
    text: 'Quel pays a gagné la Coupe du monde de football en 2018 ?',
    choices: ['La Croatie', 'La France', 'L’Allemagne', 'Le Brésil'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Elle a battu la Croatie 4 à 2 en finale, à Moscou. C’était son deuxième titre, vingt ans après celui de 1998.',
  },
  {
    type: 'choice',
    text: 'Dans quel sport peut-on faire un « strike » et un « spare » ?',
    choices: ['Le billard', 'Le curling', 'Le bowling', 'Le golf'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Faire un strike, c’est renverser les dix quilles d’un coup. Faire un spare, c’est y arriver en deux lancers.',
  },
  {
    type: 'text',
    text: 'Quel cycliste belge surnomme-t-on « le Cannibale » ?',
    rightAnswer: 'Eddy Merckx',
    variants: ['Merckx', 'Merks'],
    nearMisses: ['Axel Merckx', 'Rik Van Looy', 'Bernard Hinault'],
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'Il voulait tout gagner et ne laissait rien aux autres : 525 victoires sur route, dont cinq Tours de France.',
  },
  {
    type: 'number',
    text: 'Combien de kilomètres fait un marathon ?',
    rightAnswer: 42.195,
    margin: 10,
    unit: 'km',
    difficulty: 'easy',
    explanation:
      'Aux Jeux de Londres, en 1908, on a couru du château de Windsor à la loge royale du stade. Cette distance est restée.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays le curling est-il né ?',
    choices: ['En Écosse', 'Au Canada', 'En Norvège', 'En Suisse'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Au 16e siècle, on y faisait déjà glisser des pierres sur les lacs gelés. Des Écossais ont ensuite apporté ce jeu au Canada.',
  },
  {
    type: 'choice',
    text: 'Au judo, quelle ceinture vient juste avant la noire ?',
    choices: ['La bleue', 'La violette', 'La rouge', 'La marron'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'Les couleurs foncent avec le niveau : blanche, jaune, orange, verte, bleue, marron, puis noire.',
  },
  {
    type: 'number',
    text: 'Combien de fois Rafael Nadal a-t-il gagné Roland-Garros ?',
    rightAnswer: 14,
    margin: 8,
    unit: 'fois',
    difficulty: 'medium',
    explanation:
      'Nadal a gagné le premier en 2005, à 19 ans, et le dernier en 2022. Il n’y a perdu que 4 matchs sur 116.',
  },
  {
    type: 'text',
    text: 'Quel boxeur s’appelait Cassius Clay à la naissance ?',
    rightAnswer: 'Mohamed Ali',
    variants: ['Muhammad Ali', 'Ali'],
    nearMisses: ['Mike Tyson', 'George Foreman', 'Joe Frazier'],
    difficulty: 'medium',
    explanation:
      'Il a changé de nom en 1964, quand il est devenu musulman. Pour lui, Cassius Clay était un « nom d’esclave ».',
  },
  {
    type: 'choice',
    text: 'Quel sport se pratique sur un « dohyo » ?',
    choices: ['L’aïkido', 'Le kendo', 'Le sumo', 'Le karaté'],
    rightAnswer: 2,
    difficulty: 'hard',
    explanation:
      'Le dohyo est un cercle d’argile de 4,55 mètres. Un lutteur perd s’il en sort, ou si autre chose que ses pieds touche le sol.',
  },
  {
    type: 'choice',
    text: 'Quel Belge a été élu meilleur gardien de la Coupe du monde 1994 ?',
    choices: ['Jean-Marie Pfaff', 'Michel Preud’homme', 'Filip De Wilde', 'Jacky Munaron'],
    rightAnswer: 1,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Il n’a encaissé que quatre buts en quatre matchs. La Belgique a perdu 3 à 2 contre l’Allemagne, en huitième de finale.',
  },
  {
    type: 'number',
    text: 'En quelle année a eu lieu le premier Tour de France ?',
    rightAnswer: 1903,
    margin: 40,
    difficulty: 'hard',
    explanation:
      'Le journal « L’Auto » a créé le Tour pour vendre plus que son concurrent. Maurice Garin a gagné cette première édition.',
  },
  {
    type: 'text',
    text: 'Quelle épreuve Dick Fosbury a-t-il révolutionnée en passant la barre sur le dos ?',
    rightAnswer: 'Le saut en hauteur',
    variants: ['Hauteur'],
    nearMisses: ['Le saut en longueur', 'Le saut à la perche', 'Le triple saut'],
    difficulty: 'hard',
    explanation:
      'Sur le dos, le corps s’enroule autour de la barre. Avec ce saut, il a gagné l’or olympique à Mexico, en 1968.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : le tir à la corde a été une épreuve des Jeux olympiques.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation: 'C’était de 1900 à 1920, et la Belgique y a gagné une médaille de bronze.',
  },
  {
    type: 'choice',
    text: 'Quelle équipe de rugby danse le haka avant ses matchs ?',
    choices: ['Les Wallabies', 'Les Springboks', 'Les All Blacks', 'Les Pumas'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'C’est l’équipe de Nouvelle-Zélande. Le haka est une danse des Maoris, le premier peuple du pays, pour défier l’adversaire.',
  },
  {
    type: 'choice',
    text: 'Comment s’appelle la petite boule que l’on vise à la pétanque ?',
    choices: ['Le cochonnet', 'Le carreau', 'Le pointeur', 'Le tireur'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'On marque en plaçant ses boules le plus près de lui. Un carreau, c’est un tir qui prend la place d’une boule adverse.',
  },
  {
    type: 'number',
    text: 'Combien de trous compte un parcours de golf classique ?',
    rightAnswer: 18,
    margin: 9,
    unit: 'trous',
    difficulty: 'easy',
    explanation:
      'Ça vient de Saint Andrews, en Écosse : en 1764, ce club célèbre est passé de 22 trous à 18, et les autres l’ont imité.',
  },
  {
    type: 'text',
    text: 'Sur quel agrès la Belge Nina Derwael a-t-elle gagné l’or olympique à Tokyo ?',
    rightAnswer: 'Les barres asymétriques',
    variants: ['Barres', 'Asymétriques'],
    nearMisses: ['Les barres parallèles', 'La barre fixe', 'La poutre'],
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'Elle y était déjà championne du monde. C’était la première médaille d’or olympique de la gymnastique belge.',
  },
  {
    type: 'number',
    text: 'À quelle distance du but tire-t-on un penalty, au football ?',
    rightAnswer: 11,
    margin: 6,
    unit: 'm',
    difficulty: 'medium',
    explanation:
      'C’est la conversion des 12 yards de la règle britannique de 1891. De là, le tireur marque environ trois fois sur quatre.',
  },
  {
    type: 'choice',
    text: 'Dans quelle discipline Nafissatou Thiam a-t-elle gagné trois titres olympiques ?',
    choices: ['Le décathlon', 'Le pentathlon', 'Le triathlon', 'L’heptathlon'],
    rightAnswer: 3,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      '« Hepta » veut dire « sept » en grec : trois courses, deux sauts et deux lancers. Elle a gagné à Rio, à Tokyo et à Paris.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : il existe un sport qui alterne des rounds d’échecs et des rounds de boxe.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'C’est le chess-boxing : on gagne par échec et mat ou par K.-O. L’idée vient d’une bande dessinée d’Enki Bilal.',
  },
  {
    type: 'choice',
    text: 'Qui a gagné le marathon olympique de Rome pieds nus, en 1960 ?',
    choices: ['Emil Zátopek', 'Abebe Bikila', 'Mamo Wolde', 'Alain Mimoun'],
    rightAnswer: 1,
    otherThemes: ['Histoire'],
    difficulty: 'hard',
    explanation:
      'Ses nouvelles chaussures lui donnaient des ampoules. En 1964, à Tokyo, cet Éthiopien a gagné de nouveau, mais chaussé.',
  },
  {
    type: 'number',
    text: 'Combien de médailles d’or olympiques le nageur Michael Phelps a-t-il gagnées ?',
    rightAnswer: 23,
    margin: 15,
    unit: 'médailles',
    difficulty: 'hard',
    explanation:
      'Phelps en a gagné six à Athènes, huit à Pékin, quatre à Londres et cinq à Rio, entre 2004 et 2016.',
  },
  {
    type: 'text',
    text: 'Quel pays a gagné la première Coupe du monde de football, en 1930 ?',
    rightAnswer: 'L’Uruguay',
    variants: [],
    nearMisses: ['Le Paraguay', 'Le Brésil', 'L’Argentine'],
    otherThemes: ['Histoire'],
    difficulty: 'hard',
    explanation:
      'Ce pays organisait le tournoi, pour les 100 ans de sa Constitution. Il a battu l’Argentine 4 à 2 en finale.',
  },
  {
    type: 'choice',
    text: 'Dans quel sport marque-t-on des essais ?',
    choices: ['Le rugby', 'Le handball', 'Le hockey', 'Le water-polo'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'On aplatit le ballon derrière la ligne adverse. Au début, ça donnait juste le droit d’essayer un tir au but.',
  },
  {
    type: 'choice',
    text: 'Dans quelle ville se joue le tournoi de Roland-Garros ?',
    choices: ['Lyon', 'Paris', 'Nice', 'Monte-Carlo'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Le stade y a été construit en 1928, pour la Coupe Davis. Roland Garros était un aviateur, mort à la guerre en 1918.',
  },
  {
    type: 'choice',
    text: 'Quel sport a pour finale le Super Bowl ?',
    choices: ['Le baseball', 'Le basket', 'Le hockey sur glace', 'Le football américain'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'Les champions des deux moitiés de la NFL, le championnat des États-Unis, s’y affrontent chaque année, en février.',
  },
  {
    type: 'choice',
    text: 'Quel Suisse a gagné huit fois le tournoi de Wimbledon ?',
    choices: ['Björn Borg', 'Pete Sampras', 'Roger Federer', 'Andre Agassi'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Il a gagné de 2003 à 2007, puis en 2009, 2012 et 2017. Sampras s’est arrêté à sept titres, et Borg à cinq.',
  },
  {
    type: 'choice',
    text: 'Quel maillot porte le meilleur grimpeur du Tour de France ?',
    choices: ['Le vert', 'Le rose', 'Le jaune', 'À pois rouges'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'En 1975, le chocolat Poulain payait ce classement. Les pois auraient rappelé le papier de ses tablettes.',
  },
  {
    type: 'text',
    text: 'Quel Argentin a gagné la Coupe du monde de football 2022 comme capitaine ?',
    rightAnswer: 'Lionel Messi',
    variants: ['Messi', 'Leo Messi'],
    nearMisses: ['Diego Maradona', 'Cristiano Ronaldo', 'Neymar'],
    difficulty: 'easy',
    explanation:
      'Il a marqué deux buts en finale contre la France, battue aux tirs au but. C’était sa cinquième Coupe du monde.',
  },
  {
    type: 'text',
    text: 'Quel sprinteur jamaïcain a couru le 100 mètres en 9,58 secondes ?',
    rightAnswer: 'Usain Bolt',
    variants: ['Bolt'],
    nearMisses: ['Carl Lewis', 'Tyson Gay', 'Yohan Blake'],
    difficulty: 'easy',
    explanation:
      'C’était aux Mondiaux de Berlin, en 2009. Il a dépassé les 44 km/h au milieu de la course.',
  },
  {
    type: 'number',
    text: 'Combien de minutes de jeu compte un match de basket en NBA ?',
    rightAnswer: 48,
    margin: 25,
    unit: 'minutes',
    difficulty: 'easy',
    explanation:
      'En NBA, on joue quatre quarts-temps de 12 minutes. Dans les autres championnats, ils n’en durent souvent que 10.',
  },
  {
    type: 'number',
    text: 'Combien de mètres de long fait un bassin olympique ?',
    rightAnswer: 50,
    margin: 30,
    unit: 'm',
    difficulty: 'easy',
    explanation:
      'Un 100 mètres se nage donc en deux longueurs. Le petit bassin, celui de beaucoup de piscines, est deux fois plus court.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : un gardien de but a déjà marqué plus de cent buts dans sa carrière.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Le Brésilien Rogério Ceni en a marqué environ 130 : il tirait les coups francs et les penaltys de son club, São Paulo.',
  },
  {
    type: 'choice',
    text: 'Dans quel sport Teddy Riner est-il champion olympique ?',
    choices: ['Le judo', 'La lutte', 'Le karaté', 'L’escrime'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Ce Français de 2,04 mètres a gagné chez les plus de 100 kilos, à Londres, à Rio et à Paris.',
  },
  {
    type: 'choice',
    text: 'Quelle course cycliste surnomme-t-on « l’Enfer du Nord » ?',
    choices: ['Milan-Sanremo', 'Tour des Flandres', 'Paris-Roubaix', 'Flèche wallonne'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'En 1919, des journalistes ont donné ce nom aux paysages détruits par la guerre. Ses pavés l’ont rendu encore plus juste.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays le tennis de table est-il né ?',
    choices: ['L’Angleterre', 'La Chine', 'Le Japon', 'La Suède'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'À la fin du 19e siècle, des Anglais riches y jouaient sur la table du dîner. La Chine ne domine que depuis les années 1960.',
  },
  {
    type: 'choice',
    text: 'Dans quel sport joue-t-on la Ryder Cup ?',
    choices: ['La voile', 'L’équitation', 'Le cricket', 'Le golf'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'Samuel Ryder, un marchand de graines anglais, a offert la coupe. L’Europe y défie les États-Unis tous les deux ans.',
  },
  {
    type: 'text',
    text: 'Quel gardien belge a reçu le Gant d’or à la Coupe du monde 2018 ?',
    rightAnswer: 'Thibaut Courtois',
    variants: ['Courtois'],
    nearMisses: ['Simon Mignolet', 'Koen Casteels', 'Hugo Lloris'],
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'La Belgique a fini troisième. En quart de finale, contre le Brésil, il a détourné un tir de Neymar dans les dernières minutes.',
  },
  {
    type: 'text',
    text: 'Quelle gymnaste américaine a gagné quatre médailles d’or aux Jeux de Rio, en 2016 ?',
    rightAnswer: 'Simone Biles',
    variants: ['Biles'],
    nearMisses: ['Gabby Douglas', 'Aly Raisman', 'Nastia Liukin'],
    difficulty: 'medium',
    explanation:
      'À 19 ans, elle a gagné le concours par équipes, le concours général, le saut et le sol.',
  },
  {
    type: 'number',
    text: 'En quelle année ont eu lieu les premiers Jeux olympiques modernes ?',
    rightAnswer: 1896,
    margin: 25,
    otherThemes: ['Histoire'],
    difficulty: 'medium',
    explanation:
      'C’était à Athènes, en hommage aux Jeux de la Grèce antique. Le Français Pierre de Coubertin les avait fait renaître.',
  },
  {
    type: 'number',
    text: 'Combien de tours compte normalement le Grand Prix de Belgique de Formule 1 ?',
    rightAnswer: 44,
    margin: 25,
    unit: 'tours',
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'Un Grand Prix doit faire un peu plus de 305 km. Le circuit de Spa fait 7 km : c’est le plus long de la saison.',
  },
  {
    type: 'number',
    text: 'Combien de grammes pèse une balle de tennis de table ?',
    rightAnswer: 2.7,
    margin: 2,
    unit: 'g',
    difficulty: 'medium',
    explanation:
      'La balle est creuse et en plastique fin. Elle pèse à peu près deux fois moins qu’une feuille de papier A4.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : une médaille d’or olympique est en or massif.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Elle est surtout en argent, avec environ six grammes d’or autour. Les dernières en or massif datent des Jeux de 1912.',
  },
  {
    type: 'choice',
    text: 'Dans quel sport un « libéro » porte-t-il un maillot différent ?',
    choices: ['Le handball', 'Le volley', 'Le water-polo', 'Le hockey'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Ce spécialiste de la défense n’a pas le droit de smasher au-dessus du filet. Son maillot aide l’arbitre à le surveiller.',
  },
  {
    type: 'choice',
    text: 'Quel joueur a gagné deux fois les quatre tournois du Grand Chelem la même année ?',
    choices: ['Don Budge', 'Roy Emerson', 'Rod Laver', 'John McEnroe'],
    rightAnswer: 2,
    difficulty: 'hard',
    explanation:
      'Cet Australien l’a fait en 1962 et en 1969. Don Budge n’a réussi qu’une fois, en 1938, et les deux autres jamais.',
  },
  {
    type: 'choice',
    text: 'Où ont eu lieu les premiers Jeux olympiques d’hiver, en 1924 ?',
    choices: ['Saint-Moritz', 'Oslo', 'Chamonix', 'Innsbruck'],
    rightAnswer: 2,
    otherThemes: ['Géographie'],
    difficulty: 'hard',
    explanation:
      'Cette ville des Alpes accueillait une « semaine des sports d’hiver ». Le nom de Jeux olympiques lui a été donné après.',
  },
  {
    type: 'text',
    text: 'Quel athlète a gagné quatre médailles d’or aux Jeux de Berlin, en 1936 ?',
    rightAnswer: 'Jesse Owens',
    variants: ['Owens'],
    nearMisses: ['Carl Lewis', 'Bob Beamon', 'Tommie Smith'],
    otherThemes: ['Histoire'],
    difficulty: 'hard',
    explanation:
      'Il a gagné le 100 m, le 200 m, le relais et la longueur. Un Américain noir a ainsi fait mentir la propagande des nazis.',
  },
  {
    type: 'text',
    text: 'Quel pilote belge a gagné six fois les 24 Heures du Mans ?',
    rightAnswer: 'Jacky Ickx',
    variants: ['Ickx', 'Jacques Ickx', 'Icks', 'Ikx', 'Ix', 'Jackie Icks'],
    nearMisses: ['Thierry Boutsen', 'Thierry Neuville', 'Stoffel Vandoorne'],
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Il a gagné entre 1969 et 1982. C’était le record jusqu’en 2005, quand le Danois Tom Kristensen a gagné pour la septième fois.',
  },
  {
    type: 'text',
    text: 'Quelle gymnaste roumaine a reçu le premier 10 sur 10 des Jeux, en 1976 ?',
    rightAnswer: 'Nadia Comăneci',
    variants: ['Comăneci', 'Nadia'],
    nearMisses: ['Olga Korbut', 'Larissa Latynina', 'Nina Derwael'],
    difficulty: 'hard',
    explanation:
      'Elle avait 14 ans, et passait aux barres asymétriques. Le tableau, pas prévu pour un 10, a affiché 1,00.',
  },
  {
    type: 'number',
    text: 'Environ combien d’alvéoles y a-t-il sur une balle de golf ?',
    rightAnswer: 336,
    margin: 220,
    unit: 'alvéoles',
    difficulty: 'hard',
    explanation:
      'Aucune règle ne fixe leur nombre, souvent entre 300 et 400. Sans ces creux, la balle irait environ deux fois moins loin.',
  },
  {
    type: 'number',
    text: 'À quelle vitesse Samuel Groth a-t-il servi en 2012, un record au tennis ?',
    rightAnswer: 263,
    margin: 80,
    unit: 'km/h',
    difficulty: 'hard',
    explanation:
      'C’était à Busan, en Corée du Sud. À cette vitesse, la balle traverse le terrain en moins d’une demi-seconde.',
  },
  {
    type: 'number',
    text: 'Combien de kilomètres faisait le premier Tour de France, en seulement six étapes ?',
    rightAnswer: 2428,
    margin: 1500,
    unit: 'km',
    difficulty: 'hard',
    explanation:
      'Ça fait plus de 400 km par étape, contre moins de 200 aujourd’hui. Les coureurs roulaient aussi la nuit.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : des artistes ont déjà gagné des médailles aux Jeux olympiques pour leurs œuvres.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Art et monuments'],
    difficulty: 'hard',
    explanation:
      'De 1912 à 1948, on a récompensé des peintres, des poètes et des architectes. Coubertin voulait unir le sport et l’art.',
  },
  {
    type: 'choice',
    text: 'Quel cadeau le tournoi de Gstaad a-t-il fait à Roger Federer, en 2003 ?',
    choices: ['Une vache', 'Un chalet', 'Un cor des Alpes', 'Une montre'],
    rightAnswer: 0,
    otherWordings: ['Une vache laitière', 'Une vache suisse', 'Une génisse', 'Un veau', 'Un bovin'],
    otherThemes: ['Animaux'],
    difficulty: 'hard',
    explanation:
      'Elle s’appelait Juliette. Le tournoi, dans les Alpes suisses, fêtait ainsi la première victoire de Federer à Wimbledon.',
  },
  {
    type: 'choice',
    text: 'Que boit le vainqueur des 500 miles d’Indianapolis, juste après la course ?',
    choices: ['Du champagne', 'De la bière', 'Du lait', 'Du cola'],
    rightAnswer: 2,
    otherWordings: ['Du lait frais', 'Un verre de lait', 'Une bouteille de lait'],
    difficulty: 'hard',
    explanation:
      'En 1936, le vainqueur, Louis Meyer, a bu du babeurre, une sorte de lait. L’industrie du lait en a fait une tradition.',
  },
  {
    type: 'choice',
    text: 'À Detroit, que lancent des fans de hockey sur la glace pour porter chance ?',
    choices: ['Une chaussure', 'Un homard', 'Une crêpe', 'Un poulpe'],
    rightAnswer: 3,
    otherWordings: ['Une pieuvre'],
    otherThemes: ['Animaux'],
    difficulty: 'medium',
    explanation:
      'En 1952, ses huit bras valaient les huit victoires à obtenir pour gagner la coupe.',
  },
  {
    type: 'choice',
    text: 'Dans quoi un Italien a-t-il caché la Coupe du monde de football pendant la guerre ?',
    choices: ['Un four', 'Une boîte à chaussures', 'Un piano', 'Un tonneau de vin'],
    rightAnswer: 1,
    otherWordings: [
      'Une boîte',
      'Un carton à chaussures',
      'Un carton',
      'Dans une boîte',
      'Sous son lit',
    ],
    otherThemes: ['Histoire'],
    difficulty: 'medium',
    explanation:
      'Ottorino Barassi, un dirigeant du football, avait glissé la boîte sous son lit, de peur que les nazis volent la coupe.',
  },
  {
    type: 'choice',
    text: 'Quel trophée géant gagne le vainqueur de la course cycliste Tirreno-Adriatico ?',
    choices: ['Une ancre', 'Un jambon', 'Un coquillage', 'Un trident'],
    rightAnswer: 3,
    otherWordings: ['Un trident doré', 'Une fourche', 'Le trident de Neptune'],
    difficulty: 'hard',
    explanation: 'La course va d’une mer à l’autre : c’est l’arme de Neptune, le dieu de la mer.',
  },
  {
    type: 'choice',
    text: 'Aux Jeux de 1904, qu’a-t-on fait avaler au futur vainqueur du marathon, en pleine course ?',
    choices: ['Du piment', 'Du café', 'Du sirop d’érable', 'Du poison'],
    rightAnswer: 3,
    otherWordings: [
      'De la strychnine',
      'De la mort-aux-rats',
      'Du brandy',
      'Du cognac',
      'De l’alcool',
      'Des blancs d’œufs',
      'Un blanc d’œuf',
      'Des œufs',
      'Strychnine',
      'Alcool',
      'Mort-aux-rats',
    ],
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'Un peu de strychnine, du brandy et du blanc d’œuf : on croyait que ça le stimulerait.',
  },
];
