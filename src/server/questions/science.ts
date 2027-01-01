import type { ThemeQuestion } from './theme-question';

export const SCIENCE: ThemeQuestion[] = [
  {
    type: 'choice',
    text: 'Quelle planète est la plus proche du Soleil ?',
    choices: ['Vénus', 'Mercure', 'Mars', 'Jupiter'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Elle tourne à 58 millions de km du Soleil, contre 108 millions pour Vénus et 150 pour la Terre.',
  },
  {
    type: 'text',
    text: 'Quel scientifique est l’auteur de la formule E = mc² ?',
    rightAnswer: 'Albert Einstein',
    variants: ['Einstein'],
    nearMisses: ['Isaac Newton', 'Stephen Hawking', 'Niels Bohr'],
    difficulty: 'easy',
    explanation:
      'En 1905, il a montré que la masse est de l’énergie : E vaut la masse m fois la vitesse de la lumière c au carré.',
  },
  {
    type: 'choice',
    text: 'De quel gaz l’air que tu respires contient-il le plus ?',
    choices: ['L’oxygène', 'L’argon', 'Le gaz carbonique', 'L’azote'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'L’air en contient 78 %, contre 21 % d’oxygène. L’argon et le gaz carbonique font moins de 1 % à eux deux.',
  },
  {
    type: 'number',
    text: 'Combien d’os a normalement un adulte ?',
    rightAnswer: 206,
    margin: 100,
    unit: 'os',
    difficulty: 'medium',
    explanation:
      'Un bébé en a environ 270, mais plusieurs se soudent pendant la croissance, comme ceux du crâne.',
  },
  {
    type: 'choice',
    text: 'Quel est le plus petit os du corps humain ?',
    choices: ['Le marteau', 'Le coccyx', 'L’étrier', 'L’enclume'],
    rightAnswer: 2,
    difficulty: 'hard',
    explanation:
      'Cet os de l’oreille mesure environ 3 millimètres. Il transmet les vibrations du son à l’oreille interne.',
  },
  {
    type: 'number',
    text: 'Quel est le numéro atomique de l’or ?',
    rightAnswer: 79,
    margin: 40,
    difficulty: 'hard',
    explanation: 'Ce numéro compte les protons : chaque atome d’or en a 79 dans son noyau.',
  },
  {
    type: 'choice',
    text: 'Quelle planète surnomme-t-on la planète rouge ?',
    choices: ['Vénus', 'Jupiter', 'Mars', 'Saturne'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation: 'Son sol est couvert d’une poussière riche en oxyde de fer : de la rouille.',
  },
  {
    type: 'choice',
    text: 'Quel dinosaure portait trois cornes ?',
    choices: ['Le tricératops', 'Le diplodocus', 'Le stégosaure', 'Le vélociraptor'],
    rightAnswer: 0,
    otherThemes: ['Animaux'],
    difficulty: 'easy',
    explanation:
      'Il en avait deux au-dessus des yeux et une sur le nez. En grec, son nom veut dire « face à trois cornes ».',
  },
  {
    type: 'text',
    text: 'Quel gaz fait s’envoler les ballons de fête ?',
    rightAnswer: 'L’hélium',
    variants: [],
    nearMisses: ['L’hydrogène', 'L’oxygène', 'L’azote'],
    difficulty: 'easy',
    explanation:
      'Il est environ sept fois plus léger que l’air. Et il ne brûle pas, contrairement à l’hydrogène.',
  },
  {
    type: 'number',
    text: 'Combien de dents a un adulte, avec les dents de sagesse ?',
    rightAnswer: 32,
    margin: 10,
    unit: 'dents',
    difficulty: 'easy',
    explanation:
      'Chaque demi-mâchoire en a huit : deux incisives, une canine, deux prémolaires et trois molaires.',
  },
  {
    type: 'choice',
    text: 'Qui a découvert la pénicilline ?',
    choices: ['Louis Pasteur', 'Marie Curie', 'Robert Koch', 'Alexander Fleming'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'En 1928, une moisissure tombée dans une de ses boîtes de culture avait tué les bactéries autour d’elle.',
  },
  {
    type: 'choice',
    text: 'Quelle est la planète la plus chaude du Système solaire ?',
    choices: ['Mercure', 'Vénus', 'Mars', 'Jupiter'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Mercure est plus près du Soleil, mais l’épaisse atmosphère de Vénus piège la chaleur : il y fait environ 460 °C.',
  },
  {
    type: 'number',
    text: 'En quelle année un homme a-t-il marché sur la Lune pour la première fois ?',
    rightAnswer: 1969,
    margin: 40,
    otherThemes: ['Histoire'],
    difficulty: 'medium',
    explanation:
      'Neil Armstrong y a posé le pied le 21 juillet, à l’heure belge, pendant la mission Apollo 11.',
  },
  {
    type: 'text',
    text: 'Quel métal est liquide à température ambiante ?',
    rightAnswer: 'Le mercure',
    variants: ['Vif-argent'],
    nearMisses: ['Le plomb', 'L’étain', 'L’argent'],
    difficulty: 'medium',
    explanation: 'Ses atomes s’attirent si peu entre eux qu’il ne devient solide qu’à −39 °C.',
  },
  {
    type: 'choice',
    text: 'Quel métal est le plus abondant dans la croûte terrestre ?',
    choices: ['L’aluminium', 'Le fer', 'Le cuivre', 'Le titane'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      'Il forme environ 8 % de la croûte, contre 5 % pour le fer, qui a surtout coulé vers le centre de la Terre.',
  },
  {
    type: 'choice',
    text: 'Quel organe produit l’insuline ?',
    choices: ['Le foie', 'La rate', 'Le rein', 'Le pancréas'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'Quand le sucre monte dans le sang, le pancréas libère de l’insuline, qui le fait redescendre.',
  },
  {
    type: 'number',
    text: 'Combien de chromosomes a une cellule humaine normale ?',
    rightAnswer: 46,
    margin: 30,
    unit: 'chromosomes',
    difficulty: 'hard',
    explanation: 'Ils vont par paires : 23 viennent de ta mère, et 23 de ton père.',
  },
  {
    type: 'text',
    text: 'Quelle est la plus grande lune de Saturne ?',
    rightAnswer: 'Titan',
    variants: [],
    nearMisses: ['Triton', 'Encelade', 'Ganymède'],
    difficulty: 'hard',
    explanation:
      'Avec 5 150 km de diamètre, cette lune est plus grande que Mercure. Seul Ganymède, une lune de Jupiter, la dépasse.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : dans le vide, une plume et un marteau tombent à la même vitesse.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'C’est l’air qui freine la plume. Un astronaute l’a montré sur la Lune, en 1971 : les deux se posent ensemble.',
  },
  {
    type: 'choice',
    text: 'Quelle vitamine ta peau fabrique-t-elle grâce au soleil ?',
    choices: ['La vitamine A', 'La vitamine B12', 'La vitamine C', 'La vitamine D'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'Les rayons UVB du soleil transforment dans ta peau une molécule proche du cholestérol en vitamine D.',
  },
  {
    type: 'text',
    text: 'Quelle force fait tomber les pommes par terre ?',
    rightAnswer: 'La gravité',
    variants: [
      'Gravitation',
      'Pesanteur',
      'Poids',
      'Attraction',
      'Attraction terrestre',
      'Attraction gravitationnelle',
      'Force de gravité',
      'Force de pesanteur',
      'Force d’attraction',
      'Force gravitationnelle',
    ],
    nearMisses: ['Magnétisme', 'Force centrifuge'],
    difficulty: 'easy',
    explanation:
      'La Terre attire tout ce qui a une masse. Newton a compris que la même force retient la Lune autour de nous.',
  },
  {
    type: 'number',
    text: 'Environ combien de litres de sang circulent dans le corps d’un adulte ?',
    rightAnswer: 5,
    margin: 4,
    unit: 'litres',
    difficulty: 'easy',
    explanation:
      'Le sang fait environ 7 % du poids du corps : à peu près 5 litres pour une personne de 70 kilos.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : on n’utilise que 10 % de son cerveau.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'L’imagerie montre que presque toutes les zones du cerveau servent, même pendant le sommeil.',
  },
  {
    type: 'choice',
    text: 'Quelle couleur se trouve tout à l’extérieur d’un arc-en-ciel ?',
    choices: ['Le rouge', 'Le violet', 'Le bleu', 'Le jaune'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Les gouttes de pluie renvoient le rouge sous un angle plus grand que le violet : 42 degrés, contre 40.',
  },
  {
    type: 'text',
    text: 'Quelle scientifique a gagné deux prix Nobel, en physique puis en chimie ?',
    rightAnswer: 'Marie Curie',
    variants: ['Curie', 'Madame Curie', 'Marie Sklodowska-Curie'],
    nearMisses: ['Pierre Curie', 'Irène Joliot-Curie'],
    otherThemes: ['Histoire'],
    difficulty: 'medium',
    explanation:
      'Elle a reçu le premier en 1903, pour la radioactivité, et le second en 1911, pour le radium et le polonium.',
  },
  {
    type: 'number',
    text: 'Combien de minutes la lumière du Soleil met-elle pour arriver sur la Terre ?',
    rightAnswer: 8,
    margin: 7,
    unit: 'minutes',
    difficulty: 'medium',
    explanation:
      'Le Soleil est à 150 millions de km, et la lumière parcourt 300 000 km par seconde : ça fait 500 secondes.',
  },
  {
    type: 'choice',
    text: 'Laquelle de ces lettres n’apparaît dans aucun symbole du tableau périodique ?',
    choices: ['Le K', 'Le J', 'Le Z', 'Le X'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Le Q est la seule autre lettre absente. Le K est le potassium, et on trouve le Z dans le zinc, Zn, et le X dans le xénon, Xe.',
  },
  {
    type: 'choice',
    text: 'Quelle particule a valu le prix Nobel au Belge François Englert, en 2013 ?',
    choices: ['Le neutrino', 'Le quark top', 'Le boson de Higgs', 'Le gluon'],
    rightAnswer: 2,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Avec Robert Brout, Englert a expliqué dès 1964 d’où vient la masse des particules. On a observé ce boson en 2012.',
  },
  {
    type: 'number',
    text: 'Combien d’années Neptune met-elle pour faire le tour du Soleil ?',
    rightAnswer: 165,
    margin: 120,
    unit: 'ans',
    difficulty: 'hard',
    explanation:
      'Neptune est 30 fois plus loin du Soleil que la Terre : son orbite est plus longue, et elle avance plus lentement.',
  },
  {
    type: 'choice',
    text: 'Quel est le plus grand organe du corps humain ?',
    choices: ['Le foie', 'Le cœur', 'Le cerveau', 'La peau'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'Celle d’un adulte couvre presque deux mètres carrés et pèse plusieurs kilos. Le foie, lui, pèse environ 1,5 kilo.',
  },
  {
    type: 'choice',
    text: 'Quel astre provoque surtout les marées ?',
    choices: ['La Lune', 'Le Soleil', 'Vénus', 'Jupiter'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Son attraction soulève les océans. Le Soleil le fait aussi, mais deux fois moins, car il est bien plus loin.',
  },
  {
    type: 'text',
    text: 'Dans quelle galaxie se trouve la Terre ?',
    rightAnswer: 'La Voie lactée',
    variants: ['Milky Way'],
    nearMisses: ['Andromède', 'Le Système solaire'],
    difficulty: 'easy',
    explanation:
      'Le Soleil est une de ses étoiles, parmi plus de 100 milliards. La nuit, on la voit comme une traînée blanche.',
  },
  {
    type: 'number',
    text: 'Environ combien de fois ton cœur bat-il en une journée ?',
    rightAnswer: 100_000,
    margin: 90_000,
    unit: 'fois',
    difficulty: 'easy',
    explanation:
      'À environ 70 battements par minute, ça fait 4 200 battements par heure, et 100 800 par jour.',
  },
  {
    type: 'choice',
    text: 'De quoi est fait un diamant ?',
    choices: ['De quartz', 'De calcium', 'De carbone', 'De sel'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'C’est le même carbone que dans la mine d’un crayon, mais une énorme pression a rangé ses atomes en cristal très dur.',
  },
  {
    type: 'text',
    text: 'Quel est l’os le plus long du corps humain ?',
    rightAnswer: 'Le fémur',
    variants: ['Os de la cuisse'],
    nearMisses: ['Le tibia', 'L’humérus', 'Le péroné'],
    difficulty: 'easy',
    explanation:
      'C’est l’os de la cuisse. Il mesure environ le quart de ta taille : 45 cm pour une personne de 1,75 m.',
  },
  {
    type: 'choice',
    text: 'Que mesure un sismographe ?',
    choices: ['Les séismes', 'Le vent', 'La pression', 'Les marées'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'L’appareil enregistre les vibrations du sol, même très faibles. « Seismos » veut dire « secousse » en grec.',
  },
  {
    type: 'text',
    text: 'Quel gaz les plantes absorbent-elles pour la photosynthèse ?',
    rightAnswer: 'Le CO2',
    variants: ['Gaz carbonique', 'Dioxyde de carbone'],
    nearMisses: ['L’oxygène', 'L’azote', 'Monoxyde de carbone'],
    difficulty: 'easy',
    explanation:
      'Avec de l’eau et la lumière du soleil, les plantes en font du sucre pour grandir, et rejettent de l’oxygène.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : dans l’espace, on peut entendre une explosion de loin.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Le son a besoin d’air ou d’une autre matière pour voyager : au cinéma, on triche.',
  },
  {
    type: 'number',
    text: 'Combien de côtes a normalement un être humain ?',
    rightAnswer: 24,
    margin: 14,
    unit: 'côtes',
    difficulty: 'easy',
    explanation:
      'Il y en a 12 de chaque côté, attachées aux vertèbres du dos. Les hommes et les femmes en ont autant.',
  },
  {
    type: 'choice',
    text: 'Quel est l’élément chimique le plus abondant de l’Univers ?',
    choices: ['L’oxygène', 'L’hydrogène', 'L’hélium', 'Le carbone'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'C’est l’atome le plus simple : un proton et un électron. Le Big Bang en a produit bien plus que tout le reste.',
  },
  {
    type: 'choice',
    text: 'Quel groupe sanguin peut-on donner à presque tout le monde ?',
    choices: ['AB positif', 'A négatif', 'O négatif', 'B positif'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'Les globules rouges O négatif n’ont ni antigène A, ni B, ni rhésus D : le corps qui les reçoit n’a presque rien à attaquer.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : les ongles et les cheveux continuent de pousser après la mort.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'C’est la peau qui se dessèche et se rétracte : ils ont seulement l’air plus longs.',
  },
  {
    type: 'choice',
    text: 'Quelle planète tourne couchée sur le côté ?',
    choices: ['Uranus', 'Neptune', 'Saturne', 'Mars'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Son axe est penché de 98 degrés, sans doute à cause d’un choc géant dans sa jeunesse.',
  },
  {
    type: 'number',
    text: 'À quelle vitesse, en km/h, le son voyage-t-il dans l’air à 20 °C ?',
    rightAnswer: 1235,
    margin: 900,
    unit: 'km/h',
    difficulty: 'medium',
    explanation:
      'Ça fait 343 mètres par seconde : le tonnerre d’un éclair tombé à un kilomètre met environ trois secondes à arriver.',
  },
  {
    type: 'text',
    text: 'Quel savant grec aurait crié « Eurêka ! » dans son bain ?',
    rightAnswer: 'Archimède',
    variants: [],
    nearMisses: ['Pythagore', 'Euclide', 'Aristote'],
    otherThemes: ['Histoire'],
    difficulty: 'medium',
    explanation:
      'D’après la légende, il venait de comprendre qu’un corps plongé dans l’eau en déplace un volume égal au sien.',
  },
  {
    type: 'choice',
    text: 'Qu’a inventé Alessandro Volta, vers 1800 ?',
    choices: ['L’ampoule', 'La pile', 'Le téléphone', 'Le paratonnerre'],
    rightAnswer: 1,
    otherThemes: ['Histoire'],
    difficulty: 'medium',
    explanation:
      'Volta a empilé des disques de zinc et de cuivre, séparés par du carton mouillé d’eau salée. D’où le nom de « pile ».',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : la Terre est plus proche du Soleil en janvier qu’en juillet.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Son orbite est un peu ovale : la Terre est 5 millions de km plus près en janvier. Les saisons viennent de son axe penché.',
  },
  {
    type: 'choice',
    text: 'Contre quelle maladie Edward Jenner a-t-il testé un vaccin, en 1796 ?',
    choices: ['La rage', 'La tuberculose', 'La peste', 'La variole'],
    rightAnswer: 3,
    otherThemes: ['Histoire'],
    difficulty: 'medium',
    explanation:
      'Jenner a montré que la vaccine, une maladie bénigne des vaches, protégeait de la variole. D’où le mot « vaccin ».',
  },
  {
    type: 'number',
    text: 'Combien de kilomètres séparent en moyenne la Terre de la Lune ?',
    rightAnswer: 384_400,
    margin: 300_000,
    unit: 'km',
    difficulty: 'medium',
    explanation:
      'C’est environ 30 fois le diamètre de la Terre. La distance varie, car l’orbite de la Lune est un peu ovale.',
  },
  {
    type: 'choice',
    text: 'Quel métal a pour symbole chimique la lettre W ?',
    choices: ['Le titane', 'Le vanadium', 'Le tungstène', 'Le zinc'],
    rightAnswer: 2,
    difficulty: 'hard',
    explanation:
      'Le W vient de « wolfram », l’autre nom du tungstène, que les Allemands utilisent encore.',
  },
  {
    type: 'text',
    text: 'Quel médecin né à Bruxelles a révolutionné l’anatomie en 1543 ?',
    rightAnswer: 'André Vésale',
    variants: ['Vésale', 'Andreas Vesalius', 'Vesalius'],
    nearMisses: ['Ambroise Paré', 'Paracelse', 'Galien'],
    otherThemes: ['Belgique', 'Histoire'],
    difficulty: 'hard',
    explanation:
      'Il a disséqué lui-même des corps humains, et corrigé des erreurs de Galien que l’on répétait depuis 1 300 ans.',
  },
  {
    type: 'number',
    text: 'Combien d’éléments compte le tableau périodique ?',
    rightAnswer: 118,
    margin: 60,
    unit: 'éléments',
    difficulty: 'hard',
    explanation:
      'On trouve les 94 premiers dans la nature, parfois à l’état de traces. Les 24 autres ont été créés en laboratoire.',
  },
  {
    type: 'choice',
    text: 'Où se trouve l’os hyoïde ?',
    choices: ['Dans la main', 'Dans le pied', 'Dans le cou', 'Dans l’oreille'],
    rightAnswer: 2,
    otherWordings: [
      'Le cou',
      'Dans la gorge',
      'La gorge',
      'Sous la langue',
      'Près du larynx',
      'Au-dessus du larynx',
      'Sous la mâchoire',
      'Sous le menton',
    ],
    difficulty: 'hard',
    explanation:
      'Cet os est au-dessus du larynx et soutient la langue. Il ne touche aucun autre os : des muscles et des ligaments le tiennent.',
  },
  {
    type: 'text',
    text: 'Quel moine a découvert les lois de l’hérédité avec des petits pois ?',
    rightAnswer: 'Gregor Mendel',
    variants: ['Mendel'],
    nearMisses: ['Charles Darwin', 'Dmitri Mendeleïev', 'Lamarck'],
    difficulty: 'hard',
    explanation:
      'En croisant des milliers de plants, il a vu que la couleur et la forme des pois se transmettent selon des règles fixes.',
  },
  {
    type: 'choice',
    text: 'Autour de quelle planète tourne la lune glacée Europe ?',
    choices: ['Saturne', 'Uranus', 'Jupiter', 'Neptune'],
    rightAnswer: 2,
    difficulty: 'hard',
    explanation:
      'Galilée a découvert Europe en 1610, avec trois autres grandes lunes de Jupiter : Io, Ganymède et Callisto.',
  },
  {
    type: 'number',
    text: 'Combien de jours Mars met-elle pour faire le tour du Soleil ?',
    rightAnswer: 687,
    margin: 400,
    unit: 'jours',
    difficulty: 'hard',
    explanation:
      'Mars est 1,5 fois plus loin du Soleil que la Terre : son orbite est plus longue, et elle avance plus lentement.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : Saturne est moins dense que l’eau.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      'Saturne est surtout faite d’hydrogène et d’hélium, très légers : un litre pèse environ 700 grammes en moyenne.',
  },
  {
    type: 'text',
    text: 'Quelle fille du poète Lord Byron a publié un programme informatique dès 1843 ?',
    rightAnswer: 'Ada Lovelace',
    variants: ['Lovelace', 'Ada Byron', 'Ada'],
    nearMisses: ['Mary Shelley', 'Grace Hopper'],
    otherThemes: ['Histoire'],
    difficulty: 'hard',
    explanation:
      'Son programme devait calculer une suite de nombres sur la machine de Charles Babbage, qui n’a jamais été construite en entier.',
  },
  {
    type: 'number',
    text: 'Quel âge a l’Univers, en milliards d’années ?',
    rightAnswer: 13.8,
    margin: 8,
    unit: 'milliards d’années',
    difficulty: 'hard',
    explanation:
      'On calcule cet âge avec la plus vieille lumière de l’Univers, et la vitesse à laquelle il grandit.',
  },
  {
    type: 'choice',
    text: 'Dans quoi un alchimiste allemand a-t-il découvert le phosphore, en 1669 ?',
    choices: ['Du charbon', 'De l’urine', 'Du vinaigre', 'Du sang'],
    rightAnswer: 1,
    otherWordings: [
      'Urine',
      'Dans l’urine',
      'De l’urine humaine',
      'Du pipi',
      'Pisse',
      'De la pisse',
    ],
    difficulty: 'hard',
    explanation:
      'L’alchimiste cherchait de l’or dans ce liquide jaune. L’urine contient des phosphates, qui ont donné du phosphore en chauffant.',
  },
  {
    type: 'choice',
    text: 'Pour étudier la vision, qu’est-ce que Newton s’est glissé entre l’œil et l’os ?',
    choices: ['Une plume', 'Un cheveu', 'Une grosse aiguille', 'Un bout de verre'],
    rightAnswer: 2,
    otherWordings: ['Une aiguille', 'Un poinçon', 'Une épingle'],
    otherThemes: ['Histoire'],
    difficulty: 'medium',
    explanation:
      'Newton voulait savoir si une pression sur l’œil crée des couleurs : en appuyant, il a vu des cercles colorés.',
  },
  {
    type: 'choice',
    text: 'En 1816, avec quoi le docteur Laennec a-t-il fait le premier stéthoscope ?',
    choices: ['Une flûte', 'Du papier roulé', 'Un entonnoir', 'Une corne de vache'],
    rightAnswer: 1,
    otherWordings: [
      'Un cahier',
      'Une feuille de papier',
      'Un rouleau de papier',
      'Du papier',
      'Des feuilles roulées',
    ],
    otherThemes: ['Histoire'],
    difficulty: 'medium',
    explanation:
      'Laennec n’osait pas coller l’oreille à la poitrine d’une patiente. Avec ce rouleau, il a même mieux entendu son cœur.',
  },
  {
    type: 'choice',
    text: 'En 1984, qu’a bu le docteur Barry Marshall pour comprendre les ulcères ?',
    choices: ['De l’acide', 'Du vinaigre', 'Des bactéries', 'Du piment liquide'],
    rightAnswer: 2,
    otherWordings: [
      'Des microbes',
      'Un bouillon de bactéries',
      'Un bouillon de culture',
      'Une culture de bactéries',
    ],
    difficulty: 'medium',
    explanation:
      'Marshall voulait prouver qu’une bactérie, et pas le stress, cause la plupart des ulcères. Son estomac s’est vite enflammé.',
  },
  {
    type: 'choice',
    text: 'Qu’est-ce que l’astronome Tycho Brahe a perdu dans un duel, en 1566 ?',
    choices: ['Une oreille', 'Un œil', 'Un doigt', 'Le nez'],
    rightAnswer: 3,
    otherWordings: [
      'Son nez',
      'Un bout de nez',
      'Un morceau de nez',
      'Le bout du nez',
      'Une partie du nez',
    ],
    otherThemes: ['Histoire'],
    difficulty: 'medium',
    explanation:
      'Tycho Brahe s’est battu à l’épée contre un cousin éloigné. Il a ensuite porté un faux nez, sans doute en laiton.',
  },
];
