import type { ThemeQuestion } from './theme-question';

export const GEOGRAPHY: ThemeQuestion[] = [
  {
    type: 'choice',
    text: 'Quelle est la capitale du Canada ?',
    choices: ['Toronto', 'Montréal', 'Vancouver', 'Ottawa'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'La reine Victoria l’a choisie en 1857, pour départager Montréal, Toronto et Québec.',
  },
  {
    type: 'text',
    text: 'Quelle est la capitale du Portugal ?',
    rightAnswer: 'Lisbonne',
    variants: ['Lisboa', 'Lisbon'],
    nearMisses: ['Porto', 'Madrid'],
    difficulty: 'easy',
    explanation:
      'De ce port ouvert sur l’Atlantique, Vasco de Gama est parti vers l’Inde en 1497. Porto est la deuxième ville du pays.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays se trouve la plus grande partie du désert d’Atacama ?',
    choices: ['Au Mexique', 'En Namibie', 'Au Chili', 'En Australie'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'Ce désert longe le Pacifique, dans le nord du pays. Les Andes bloquent la pluie : certains coins n’en voient presque jamais.',
  },
  {
    type: 'number',
    text: 'Combien de pays ont une frontière terrestre avec l’Allemagne ?',
    rightAnswer: 9,
    margin: 5,
    unit: 'pays',
    difficulty: 'medium',
    explanation:
      'L’Allemagne touche le Danemark, la Pologne, la Tchéquie, l’Autriche, la Suisse, la France et les trois pays du Benelux.',
  },
  {
    type: 'choice',
    text: 'Quel pays est entièrement entouré par l’Afrique du Sud ?',
    choices: ['Le Lesotho', 'Le Botswana', 'Le Zimbabwe', 'L’Eswatini'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      'Ce royaume de montagnes était une colonie britannique à part, indépendante en 1966. L’Eswatini touche aussi le Mozambique.',
  },
  {
    type: 'text',
    text: 'Quel est le plus grand pays d’Afrique par sa superficie ?',
    rightAnswer: 'L’Algérie',
    variants: [],
    nearMisses: ['Le Soudan', 'Le Congo', 'L’Égypte', 'Le Nigeria'],
    difficulty: 'hard',
    explanation:
      'Elle fait 2,4 millions de km², dont une grande partie est le Sahara. Le Soudan était plus grand, avant de se diviser en 2011.',
  },
  {
    type: 'choice',
    text: 'Dans quelle ville se trouve le Colisée ?',
    choices: ['Athènes', 'Rome', 'Naples', 'Florence'],
    rightAnswer: 1,
    otherThemes: ['Art et monuments', 'Histoire'],
    difficulty: 'easy',
    explanation:
      'L’empereur Vespasien l’a fait bâtir au cœur de sa capitale, vers 72. On y venait voir des combats de gladiateurs.',
  },
  {
    type: 'choice',
    text: 'Quel est le plus grand océan du monde ?',
    choices: ['L’Atlantique', 'L’océan Indien', 'Le Pacifique', 'L’Arctique'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Il couvre presque un tiers de la planète : c’est plus que toutes les terres du monde réunies.',
  },
  {
    type: 'text',
    text: 'Quel pays a la forme d’une botte ?',
    rightAnswer: 'L’Italie',
    variants: [],
    nearMisses: ['La Grèce', 'L’Espagne', 'Le Chili'],
    difficulty: 'easy',
    explanation:
      'Son talon est dans les Pouilles, et sa pointe en Calabre. On dirait qu’elle donne un coup de pied dans la Sicile.',
  },
  {
    type: 'number',
    text: 'Combien d’étoiles y a-t-il sur le drapeau européen ?',
    rightAnswer: 12,
    margin: 8,
    unit: 'étoiles',
    difficulty: 'easy',
    explanation:
      'Ce nombre n’a rien à voir avec celui des pays : c’est le cercle d’étoiles qui symbolise l’unité.',
  },
  {
    type: 'choice',
    text: 'Quelle est la capitale de l’Australie ?',
    choices: ['Canberra', 'Sydney', 'Melbourne', 'Perth'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation: 'Elle a été construite exprès, pour départager Sydney et Melbourne.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays se trouve le temple d’Angkor Vat ?',
    choices: ['En Thaïlande', 'Au Viêt Nam', 'Au Laos', 'Au Cambodge'],
    rightAnswer: 3,
    otherThemes: ['Art et monuments'],
    difficulty: 'medium',
    explanation:
      'Des rois khmers l’ont bâti au XIIe siècle à Angkor, leur capitale. On le voit sur le drapeau du pays.',
  },
  {
    type: 'number',
    text: 'Combien de pays le Danube traverse-t-il ou longe-t-il ?',
    rightAnswer: 10,
    margin: 8,
    unit: 'pays',
    difficulty: 'medium',
    explanation:
      'Il va de l’Allemagne à la mer Noire, en Roumanie et en Ukraine. Aucun autre fleuve du monde ne touche autant de pays.',
  },
  {
    type: 'text',
    text: 'Quel est le plus petit pays du monde ?',
    rightAnswer: 'Le Vatican',
    variants: ['Cité du Vatican', 'État du Vatican'],
    nearMisses: ['Monaco', 'Saint-Marin', 'Malte'],
    difficulty: 'medium',
    explanation:
      'Avec 0,44 km², il tient tout entier dans Rome. Il est né en 1929, d’un accord entre le pape et l’Italie.',
  },
  {
    type: 'choice',
    text: 'Quel pays compte le plus de fuseaux horaires ?',
    choices: ['La Russie', 'Les États-Unis', 'La France', 'Le Royaume-Uni'],
    rightAnswer: 2,
    difficulty: 'hard',
    explanation:
      'Ses îles sont dispersées sur tout le globe, de Tahiti à La Réunion. Ça fait douze fuseaux, contre onze pour la Russie.',
  },
  {
    type: 'choice',
    text: 'Quel est le lac le plus profond du monde ?',
    choices: ['Le Tanganyika', 'Le Baïkal', 'Le lac Supérieur', 'Le Titicaca'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Il dépasse 1 600 mètres, car il remplit une faille où la croûte terrestre s’écarte. Le Tanganyika s’arrête vers 1 470.',
  },
  {
    type: 'number',
    text: 'En quelle année Constantinople a-t-elle pris le nom officiel d’Istanbul ?',
    rightAnswer: 1930,
    margin: 100,
    otherThemes: ['Histoire'],
    difficulty: 'hard',
    explanation:
      'Les Turcs disaient Istanbul depuis longtemps. Cette année-là, leur pays a demandé au monde entier d’utiliser ce nom.',
  },
  {
    type: 'text',
    text: 'Quelle est la capitale de la Nouvelle-Zélande ?',
    rightAnswer: 'Wellington',
    variants: [],
    nearMisses: ['Auckland', 'Christchurch', 'Canberra'],
    difficulty: 'hard',
    explanation:
      'Elle a remplacé Auckland en 1865, car elle est au milieu du pays, entre l’île du Nord et l’île du Sud.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : Istanbul s’étend sur deux continents.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Le détroit du Bosphore coupe Istanbul en deux : l’Europe à l’ouest, l’Asie à l’est. On passe de l’une à l’autre en ferry.',
  },
  {
    type: 'choice',
    text: 'Quel fleuve traverse Namur et Liège ?',
    choices: ['L’Escaut', 'Le Rhin', 'La Meuse', 'L’Yser'],
    rightAnswer: 2,
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'Elle vient de France, reçoit la Sambre à Namur et l’Ourthe à Liège. L’Escaut, lui, passe par Tournai, Gand et Anvers.',
  },
  {
    type: 'text',
    text: 'Quelle est la plus haute montagne du monde ?',
    rightAnswer: 'L’Everest',
    variants: ['Mont Everest'],
    nearMisses: ['K2', 'Mont Blanc', 'Kilimandjaro'],
    difficulty: 'easy',
    explanation:
      'Il culmine à 8 849 mètres. L’Inde pousse contre l’Asie depuis des millions d’années, et l’Himalaya monte encore.',
  },
  {
    type: 'number',
    text: 'Combien de kilomètres séparent Bruxelles de Paris, à vol d’oiseau ?',
    rightAnswer: 264,
    margin: 150,
    unit: 'km',
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'En Eurostar, Bruxelles-Paris prend 1 h 22, avec des pointes à 300 km/h. Par la route, compte un peu plus de 300 km.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays se trouve la ville de Tombouctou ?',
    choices: ['Au Niger', 'Au Mali', 'Au Tchad', 'Au Sénégal'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Aux portes du Sahara, cette ville s’est enrichie au Moyen Âge avec les caravanes de sel et d’or de l’empire du Mali.',
  },
  {
    type: 'text',
    text: 'Quel canal relie la mer Méditerranée à la mer Rouge ?',
    rightAnswer: 'Le canal de Suez',
    variants: ['Suez'],
    nearMisses: ['Canal de Panama', 'Canal de Corinthe'],
    difficulty: 'medium',
    explanation:
      'Ouvert en 1869, en Égypte, il évite aux bateaux de faire le tour de l’Afrique entre l’Europe et l’Asie.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : il y a plus de pyramides au Soudan qu’en Égypte.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Histoire', 'Art et monuments'],
    difficulty: 'medium',
    explanation:
      'Au Soudan, les rois de Koush ont bâti plus de 200 pyramides, petites et pointues. L’Égypte en compte moins de 150.',
  },
  {
    type: 'choice',
    text: 'Quelle mer n’a aucune côte ?',
    choices: ['La mer des Sargasses', 'La mer de Corail', 'La mer de Barents', 'La mer d’Arafura'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      'Ce sont des courants de l’Atlantique qui la bordent, pas des terres. Son nom vient de ses algues, les sargasses.',
  },
  {
    type: 'choice',
    text: 'Quelle rivière s’engouffre dans les grottes de Han ?',
    choices: ['L’Ourthe', 'La Semois', 'La Lhomme', 'La Lesse'],
    rightAnswer: 3,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Son eau creuse le calcaire depuis des centaines de milliers d’années. Elle ressort de l’autre côté de la colline, à Han.',
  },
  {
    type: 'number',
    text: 'Environ combien d’îles compte la Suède, le pays qui en a le plus ?',
    rightAnswer: 267_570,
    margin: 200_000,
    unit: 'îles',
    difficulty: 'hard',
    explanation:
      'En Suède, les lacs et la côte rabotée par les glaciers sont pleins d’îlots, et on les compte tous. Moins de mille sont habités.',
  },
  {
    type: 'text',
    text: 'Quel pays d’Afrique s’appelait la Haute-Volta jusqu’en 1984 ?',
    rightAnswer: 'Le Burkina Faso',
    variants: ['Burkina'],
    nearMisses: ['Bénin', 'Mali', 'Ghana'],
    otherThemes: ['Histoire'],
    difficulty: 'hard',
    explanation:
      'Le président Thomas Sankara a choisi ce nouveau nom, qui veut dire « pays des hommes intègres ».',
  },
  {
    type: 'choice',
    text: 'Quel pays a une feuille d’érable sur son drapeau ?',
    choices: ['La Suède', 'Le Danemark', 'L’Irlande', 'Le Canada'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'L’érable pousse dans l’est du pays, qui en tire son fameux sirop. Avant 1965, le drapeau portait l’Union Jack britannique.',
  },
  {
    type: 'choice',
    text: 'Dans quelle ville se trouve la statue du Christ Rédempteur ?',
    choices: ['Rio de Janeiro', 'São Paulo', 'Buenos Aires', 'Lisbonne'],
    rightAnswer: 0,
    otherThemes: ['Art et monuments'],
    difficulty: 'easy',
    explanation:
      'Depuis 1931, cette statue de 30 mètres ouvre les bras au-dessus de la baie, au sommet du mont Corcovado.',
  },
  {
    type: 'text',
    text: 'Quelle ville surnomme-t-on « la Grosse Pomme » ?',
    rightAnswer: 'New York',
    variants: ['New York City', 'NYC', 'NY'],
    nearMisses: ['Los Angeles', 'Chicago', 'Boston'],
    difficulty: 'easy',
    explanation:
      'Vers 1920, on appelait ainsi ses courses de chevaux, les mieux payées. Un journaliste sportif a rendu l’expression célèbre.',
  },
  {
    type: 'number',
    text: 'Combien d’étoiles y a-t-il sur le drapeau des États-Unis ?',
    rightAnswer: 50,
    margin: 30,
    unit: 'étoiles',
    difficulty: 'easy',
    explanation:
      'Il y a une étoile par État : les deux dernières sont l’Alaska et Hawaï. Les 13 bandes sont les colonies du début.',
  },
  {
    type: 'choice',
    text: 'Quel est le plus grand pays du monde par sa superficie ?',
    choices: ['Le Canada', 'La Chine', 'La Russie', 'Les États-Unis'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Elle couvre 17 millions de km², de la Baltique au Pacifique. Le Canada, deuxième, en fait à peine 10.',
  },
  {
    type: 'text',
    text: 'Quel fleuve traverse Paris ?',
    rightAnswer: 'La Seine',
    variants: [],
    nearMisses: ['La Loire', 'Le Rhône', 'La Marne'],
    difficulty: 'easy',
    explanation:
      'Elle naît en Bourgogne et finit dans la Manche, au Havre. Paris a grandi autour d’une de ses îles, l’île de la Cité.',
  },
  {
    type: 'choice',
    text: 'Dans quelle ville se promène-t-on en gondole sur le Grand Canal ?',
    choices: ['Vérone', 'Gênes', 'Milan', 'Venise'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'Ses canaux servent de rues : la ville est bâtie sur plus de cent petites îles, et sur des millions de pieux en bois.',
  },
  {
    type: 'number',
    text: 'À quelle altitude culmine le mont Blanc ?',
    rightAnswer: 4807,
    margin: 1500,
    unit: 'm',
    difficulty: 'easy',
    explanation:
      'Le rocher du mont Blanc s’arrête vers 4 792 mètres. Le reste est de la neige et de la glace, dont l’épaisseur change.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : Istanbul est la capitale de la Turquie.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation: 'C’est Ankara, depuis 1923, mais Istanbul est bien plus peuplée.',
  },
  {
    type: 'text',
    text: 'Quel volcan, le plus haut d’Europe en activité, domine la ville de Catane ?',
    rightAnswer: 'L’Etna',
    variants: ['Mont Etna', 'Ethna'],
    nearMisses: ['Le Vésuve', 'Le Stromboli', 'Le Teide'],
    difficulty: 'easy',
    explanation:
      'Il dépasse 3 300 mètres et crache de la lave presque chaque année. Le Vésuve, près de Naples, n’en fait que 1 281.',
  },
  {
    type: 'choice',
    text: 'Quelle est la capitale du Maroc ?',
    choices: ['Casablanca', 'Marrakech', 'Fès', 'Rabat'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'En 1912, les Français y ont installé le pouvoir, à la place de Fès. Casablanca est plus grande, mais n’est pas la capitale.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays se trouve la cité antique de Pétra ?',
    choices: ['L’Égypte', 'La Syrie', 'Le Liban', 'La Jordanie'],
    rightAnswer: 3,
    otherThemes: ['Art et monuments'],
    difficulty: 'medium',
    explanation:
      'Les Nabatéens, un peuple de marchands du désert, ont taillé cette ville dans le grès rose il y a plus de 2 000 ans.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : des dromadaires vivent à l’état sauvage en Australie.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Animaux'],
    difficulty: 'medium',
    explanation:
      'Au XIXe siècle, on a amené des dromadaires pour traverser le désert. Quand les camions sont arrivés, on les a relâchés.',
  },
  {
    type: 'number',
    text: 'Combien de kilomètres mesure le Nil ?',
    rightAnswer: 6650,
    margin: 3000,
    unit: 'km',
    difficulty: 'medium',
    explanation:
      'Du cœur de l’Afrique à la Méditerranée, le Nil fait 25 fois Bruxelles-Paris. L’Amazone lui dispute le record de longueur.',
  },
  {
    type: 'choice',
    text: 'Dans quel océan se trouvent les Maldives ?',
    choices: ['L’Atlantique', 'Le Pacifique', 'L’océan Indien', 'L’Arctique'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'Ces 1 200 petites îles de corail sont au sud-ouest de l’Inde, à un mètre et demi au-dessus de la mer en moyenne.',
  },
  {
    type: 'text',
    text: 'Quelle est la capitale de l’Écosse ?',
    rightAnswer: 'Édimbourg',
    variants: ['Edinburgh'],
    nearMisses: ['Glasgow', 'Dublin', 'Cardiff'],
    difficulty: 'medium',
    explanation:
      'Les rois d’Écosse y avaient un château, perché sur un ancien volcan. Glasgow est plus peuplée, mais n’est pas la capitale.',
  },
  {
    type: 'number',
    text: 'Combien de kilomètres mesure le tunnel sous la Manche ?',
    rightAnswer: 50,
    margin: 35,
    unit: 'km',
    difficulty: 'medium',
    explanation:
      'Environ 38 de ces kilomètres passent sous la mer : c’est un record. Le train met à peu près 35 minutes.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays se trouve la Cappadoce ?',
    choices: ['La Grèce', 'La Turquie', 'L’Iran', 'L’Arménie'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Elle est au centre du pays. La pluie et le vent ont sculpté ses « cheminées de fées » dans la cendre durcie de volcans.',
  },
  {
    type: 'text',
    text: 'Dans quelle mer flotte-t-on sans effort, tellement elle est salée ?',
    rightAnswer: 'La mer Morte',
    variants: ['Morte'],
    nearMisses: ['La mer Rouge', 'La mer Noire', 'La mer Caspienne'],
    difficulty: 'medium',
    explanation:
      'Son eau est presque dix fois plus salée que l’océan. Elle est donc plus dense que ton corps, qui remonte tout seul.',
  },
  {
    type: 'number',
    text: 'Combien de Länder, ses États fédérés, compte l’Allemagne ?',
    rightAnswer: 16,
    margin: 12,
    unit: 'Länder',
    difficulty: 'medium',
    explanation:
      'À la réunification, en 1990, cinq Länder de l’Est ont rejoint les onze de l’Ouest. Berlin est à la fois une ville et un Land.',
  },
  {
    type: 'choice',
    text: 'Quelle est la capitale du Kazakhstan ?',
    choices: ['Almaty', 'Tachkent', 'Astana', 'Bichkek'],
    rightAnswer: 2,
    difficulty: 'hard',
    explanation:
      '« Astana » veut justement dire « capitale » en kazakh. Elle a remplacé Almaty, la plus grande ville du pays, en 1997.',
  },
  {
    type: 'choice',
    text: 'Quel pays a pour capitale Paramaribo ?',
    choices: ['Le Guyana', 'Le Suriname', 'Le Belize', 'Le Honduras'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Cette ancienne colonie des Pays-Bas est en Amérique du Sud. On y parle néerlandais, alors que le Guyana parle anglais.',
  },
  {
    type: 'text',
    text: 'Quelle est la capitale de la Mongolie ?',
    rightAnswer: 'Oulan-Bator',
    variants: ['Ulaanbaatar'],
    nearMisses: ['Astana', 'Pékin', 'Bichkek'],
    difficulty: 'hard',
    explanation:
      'Son nom veut dire « héros rouge » : le régime communiste l’a choisi en 1924. Presque la moitié des Mongols y vivent.',
  },
  {
    type: 'number',
    text: 'À combien de mètres de profondeur descend la fosse des Mariannes ?',
    rightAnswer: 10_935,
    margin: 5000,
    unit: 'm',
    difficulty: 'hard',
    explanation:
      'L’Everest tiendrait dans la fosse, avec 2 km d’eau par-dessus. Une plaque de la croûte terrestre y plonge sous une autre.',
  },
  {
    type: 'choice',
    text: 'Entre quels pays se trouve le lac Titicaca ?',
    choices: ['Pérou et Bolivie', 'Chili et Pérou', 'Équateur et Pérou', 'Chili et Bolivie'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      'Il est dans les Andes, à 3 800 mètres d’altitude, et la frontière passe au milieu. La Bolivie y a même une marine.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : le Sahara est le plus grand désert du monde.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'C’est l’Antarctique : un désert se reconnaît au manque de pluie ou de neige, pas à la chaleur.',
  },
  {
    type: 'number',
    text: 'Combien de kilomètres mesurent, mis bout à bout, tous les murs de la Grande Muraille de Chine ?',
    rightAnswer: 21_196,
    margin: 15_000,
    unit: 'km',
    otherThemes: ['Histoire', 'Art et monuments'],
    difficulty: 'hard',
    explanation:
      'C’est plus que la moitié du tour de la Terre. On compte les murs de toutes les dynasties, même ceux qui ont disparu.',
  },
  {
    type: 'text',
    text: 'Quelle île Haïti et la République dominicaine se partagent-ils ?',
    rightAnswer: 'Hispaniola',
    variants: ['Saint-Domingue', 'St Domingue'],
    nearMisses: ['Cuba', 'Porto Rico', 'La Jamaïque'],
    difficulty: 'hard',
    explanation:
      'Christophe Colomb l’a appelée « l’île espagnole ». Plus tard, la France a pris l’ouest, qui est devenu Haïti.',
  },
  {
    type: 'choice',
    text: 'Laquelle de ces villes est la plus au nord ?',
    choices: ['Rome', 'New York', 'Madrid', 'Pékin'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      'Rome est à 41,9 degrés de latitude nord, New York à 40,7, Madrid à 40,4 et Pékin à 39,9. La mer adoucit l’hiver romain.',
  },
  {
    type: 'number',
    text: 'Combien de pays d’Afrique sont membres de l’ONU ?',
    rightAnswer: 54,
    margin: 25,
    unit: 'pays',
    difficulty: 'hard',
    explanation:
      'C’est plus d’un quart des 193 pays de l’ONU. Le plus jeune, le Soudan du Sud, n’existe que depuis 2011.',
  },
  {
    type: 'choice',
    text: 'Quelle arme voit-on sur le drapeau du Mozambique ?',
    choices: ['Une lance', 'Une machette', 'Un arc', 'Une kalachnikov'],
    rightAnswer: 3,
    otherWordings: [
      'Un AK-47',
      'Une kalach',
      'Un fusil',
      'Un fusil d’assaut',
      'Une mitraillette',
      'Une mitrailleuse',
      'Une arme à feu',
      'Une baïonnette',
    ],
    difficulty: 'hard',
    explanation:
      'Elle rappelle la lutte pour l’indépendance, obtenue du Portugal en 1975. Le livre et la houe sont l’école et l’agriculture.',
  },
  {
    type: 'choice',
    text: 'À quel animal le Cameroun doit-il son nom ?',
    choices: ['Le lion', 'La crevette', 'Le caméléon', 'Le crocodile'],
    rightAnswer: 1,
    otherWordings: ['L’écrevisse', 'La gambas', 'Un crustacé'],
    otherThemes: ['Animaux'],
    difficulty: 'hard',
    explanation:
      'En portugais, « camarão » veut dire « crevette ». Vers 1472, des marins ont donné ce nom à un fleuve qui en était plein.',
  },
  {
    type: 'choice',
    text: 'Qu’est-ce qui brûle depuis 1962 sous Centralia, une ville de Pennsylvanie ?',
    choices: ['Du pétrole', 'Du gaz', 'Du charbon', 'De la tourbe'],
    rightAnswer: 2,
    otherWordings: ['Une mine de charbon', 'Une mine', 'Le charbon d’une mine'],
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'Un feu de déchets a sans doute atteint la mine sous la ville. Impossible à éteindre, il a fait partir presque tout le monde.',
  },
  {
    type: 'choice',
    text: 'Que voit-on sur le drapeau de l’île de Man ?',
    choices: ['Un homme nu', 'Trois jambes', 'Un chat sans queue', 'Une sirène'],
    rightAnswer: 1,
    otherWordings: ['Des jambes', '3 jambes', 'Trois jambes en armure', 'Un triskèle', 'Des pieds'],
    difficulty: 'medium',
    explanation:
      'La devise de l’île explique ce symbole : « Où qu’on le jette, il restera debout. » Avec trois jambes, c’est plus facile !',
  },
  {
    type: 'choice',
    text: 'Que veut dire « Addis-Abeba », le nom de la capitale de l’Éthiopie ?',
    choices: ['Source du lion', 'Nouvelle fleur', 'Ville haute', 'Terre du café'],
    rightAnswer: 1,
    otherWordings: ['Fleur nouvelle', 'Fleur', 'Jeune fleur'],
    otherThemes: ['Mots et expressions'],
    difficulty: 'hard',
    explanation:
      'En amharique, « addis » veut dire « nouveau », et « abeba », « fleur ». L’impératrice Taytu a choisi ce nom vers 1886.',
  },
  {
    type: 'choice',
    text: 'De quelle matière sont les plus grosses pièces de monnaie de l’île de Yap ?',
    choices: ['Le corail', 'Le bois', 'Le bambou', 'La pierre'],
    rightAnswer: 3,
    otherWordings: [
      'Le calcaire',
      'La roche',
      'Le caillou',
      'En pierre',
      'De la pierre',
      'En calcaire',
    ],
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'On la taillait aux îles Palaos, à plus de 400 km, et on la ramenait en pirogue. Cet effort lui donnait sa valeur.',
  },
  {
    type: 'choice',
    text: 'À La Paz, quel costume portent ceux qui aident les piétons à traverser ?',
    choices: ['Un lama', 'Un clown', 'Un condor', 'Un zèbre'],
    rightAnswer: 3,
    otherWordings: ['Un costume de zèbre', 'Une tenue de zèbre', 'En zèbre'],
    otherThemes: ['Insolite'],
    difficulty: 'hard',
    explanation:
      'En espagnol, un passage pour piétons s’appelle « paso de cebra ». Depuis 2001, ces zèbres calment les voitures avec humour.',
  },
];
