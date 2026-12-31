import type { ThemeQuestion } from './theme-question';

export const FOOD: ThemeQuestion[] = [
  {
    type: 'choice',
    text: 'Quel est l’ingrédient principal du guacamole ?',
    choices: ['Le concombre', 'L’avocat', 'La courgette', 'Le petit pois'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation: 'Son nom vient du nahuatl, la langue des Aztèques : « sauce à l’avocat ».',
  },
  {
    type: 'text',
    text: 'Quelle herbe est à la base du pesto ?',
    rightAnswer: 'Le basilic',
    variants: ['Basilique'],
    nearMisses: ['Le persil', 'La menthe', 'La coriandre'],
    difficulty: 'easy',
    explanation:
      'On le pile avec de l’ail, des pignons, du fromage et de l’huile. En italien, « pestare » veut dire « piler ».',
  },
  {
    type: 'choice',
    text: 'Quelle épice récolte-t-on dans la fleur d’un crocus ?',
    choices: ['Le curcuma', 'Le paprika', 'La cardamome', 'Le safran'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'L’épice, ce sont les trois petits filaments rouges de la fleur, cueillis à la main. Il faut environ 150 000 fleurs pour un kilo.',
  },
  {
    type: 'number',
    text: 'En quelle année le Nutella est-il né ?',
    rightAnswer: 1964,
    margin: 40,
    otherThemes: ['Culture pop'],
    difficulty: 'medium',
    explanation:
      'Le premier pot est sorti le 20 avril, en Italie. Il remplaçait la Supercrema, une autre pâte de Ferrero, lancée en 1951.',
  },
  {
    type: 'choice',
    text: 'Quel genre de plante donne la vanille ?',
    choices: ['Un palmier', 'Un cactus', 'Une orchidée', 'Une fougère'],
    rightAnswer: 2,
    difficulty: 'hard',
    explanation:
      'La gousse est le fruit de cette orchidée, venue du Mexique. Presque partout, on doit polliniser ses fleurs à la main.',
  },
  {
    type: 'number',
    text: 'En quelle année le Coca-Cola est-il né ?',
    rightAnswer: 1886,
    margin: 50,
    otherThemes: ['Culture pop'],
    difficulty: 'hard',
    explanation:
      'Un pharmacien d’Atlanta a inventé le Coca-Cola comme tonique. Son nom vient de la feuille de coca et de la noix de kola.',
  },
  {
    type: 'choice',
    text: 'Quel légume sec est à la base du houmous ?',
    choices: ['La lentille', 'La fève', 'Le pois chiche', 'Le haricot blanc'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation: '« Houmous » veut justement dire « pois chiche » en arabe.',
  },
  {
    type: 'choice',
    text: 'Quel fromage met-on dans un tiramisu ?',
    choices: ['Le mascarpone', 'La ricotta', 'La mozzarella', 'Le gorgonzola'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Ce fromage italien, doux et très crémeux, se mélange à des œufs et du sucre. La ricotta, elle, est plus granuleuse.',
  },
  {
    type: 'text',
    text: 'Quelle sauce froide fait-on avec du jaune d’œuf, de l’huile et de la moutarde ?',
    rightAnswer: 'La mayonnaise',
    variants: ['Mayo'],
    nearMisses: ['La béarnaise', 'La vinaigrette'],
    difficulty: 'easy',
    explanation:
      'Le jaune d’œuf garde l’huile en gouttes minuscules : c’est une émulsion. La béarnaise, elle, se fait au beurre et se sert tiède.',
  },
  {
    type: 'text',
    text: 'Quel légume fait pleurer quand on le coupe ?',
    rightAnswer: 'L’oignon',
    variants: [],
    nearMisses: ['L’ail', 'Le poireau'],
    difficulty: 'easy',
    explanation: 'Il libère un gaz irritant, et tes larmes servent à en débarrasser tes yeux.',
  },
  {
    type: 'choice',
    text: 'Quel poisson met-on dans une brandade ?',
    choices: ['Le thon', 'Le saumon', 'Le hareng', 'La morue'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'La morue, c’est du cabillaud salé et séché, qui se garde longtemps. À Nîmes, on l’écrase avec de l’huile d’olive et du lait.',
  },
  {
    type: 'choice',
    text: 'De quelle céréale vient la polenta ?',
    choices: ['Le blé', 'Le maïs', 'Le riz', 'L’orge'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'La polenta est de la semoule de maïs cuite dans l’eau. Avant que le maïs arrive d’Amérique, on la faisait avec du millet.',
  },
  {
    type: 'number',
    text: 'Quel pourcentage d’eau y a-t-il dans un concombre ?',
    rightAnswer: 95,
    margin: 20,
    unit: '%',
    difficulty: 'medium',
    explanation:
      'Un concombre de 300 grammes contient donc 285 grammes d’eau. La pastèque, pourtant très juteuse, n’en a que 91 %.',
  },
  {
    type: 'text',
    text: 'Quel fruit sec est à la base du massepain ?',
    rightAnswer: 'L’amande',
    variants: [],
    nearMisses: ['La noisette', 'La noix', 'La pistache'],
    difficulty: 'medium',
    explanation:
      'Moulue et mélangée à du sucre, elle donne une pâte facile à modeler, par exemple en petits fruits ou en cochons.',
  },
  {
    type: 'choice',
    text: 'Quelle plante donne la tequila ?',
    choices: ['L’agave', 'Le cactus', 'La canne à sucre', 'Le palmier'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      'On cuit son cœur, plein de sucre, puis on le fait fermenter. Ce n’est pas un cactus, mais une cousine de l’asperge.',
  },
  {
    type: 'choice',
    text: 'Que mesure l’échelle de Scoville ?',
    choices: [
      'L’acidité d’un vin',
      'L’âge d’un fromage',
      'L’amertume du café',
      'La force d’un piment',
    ],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'Le pharmacien Wilbur Scoville l’a créée en 1912. Un poivron est à 0, et un piment habanero dépasse 100 000.',
  },
  {
    type: 'number',
    text: 'En quelle année la margarine a-t-elle été inventée ?',
    rightAnswer: 1869,
    margin: 80,
    difficulty: 'hard',
    explanation:
      'Napoléon III cherchait un remplaçant du beurre, bon marché et facile à conserver.',
  },
  {
    type: 'number',
    text: 'En quelle année le premier Guide Michelin est-il sorti ?',
    rightAnswer: 1900,
    margin: 40,
    difficulty: 'hard',
    explanation:
      'Michelin l’offrait aux automobilistes, pour les faire rouler et user leurs pneus. Les étoiles ne sont arrivées qu’en 1926.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : le chocolat blanc contient de la pâte de cacao.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Du cacao, le chocolat blanc ne garde que le beurre : c’est pour cela qu’il n’est pas brun.',
  },
  {
    type: 'choice',
    text: 'Avec quelle viande fait-on le plus souvent les carbonnades flamandes ?',
    choices: ['Le porc', 'Le veau', 'Le bœuf', 'L’agneau'],
    rightAnswer: 2,
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'Il devient tendre en mijotant deux ou trois heures dans la bière. Une tartine de moutarde épaissit la sauce.',
  },
  {
    type: 'text',
    text: 'Quel petit légume rond et vert porte le nom de notre capitale ?',
    rightAnswer: 'Le chou de Bruxelles',
    variants: ['Chou', 'Choux'],
    nearMisses: ['Petit pois', 'Chou-fleur', 'Brocoli'],
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'Les maraîchers autour de Bruxelles l’aimaient, dit-on, car il prend peu de place : il pousse le long d’une haute tige.',
  },
  {
    type: 'number',
    text: 'Dans l’eau bouillante, combien de minutes faut-il pour cuire un œuf dur ?',
    rightAnswer: 10,
    margin: 6,
    unit: 'minutes',
    difficulty: 'easy',
    explanation:
      'Compte 3 minutes pour un œuf à la coque et 6 pour un œuf mollet : la chaleur met du temps à durcir le jaune, au centre.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays a-t-on inventé la pizza hawaïenne, à l’ananas ?',
    choices: ['Au Canada', 'Aux États-Unis', 'En Italie', 'En Australie'],
    rightAnswer: 0,
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'Sam Panopoulos, venu de Grèce, l’a créée en 1962 dans son restaurant de l’Ontario. Son ananas était de marque « Hawaiian ».',
  },
  {
    type: 'text',
    text: 'Quel fromage belge à l’odeur forte est le seul du pays à avoir une AOP ?',
    rightAnswer: 'Le herve',
    variants: ['Fromage de Herve'],
    nearMisses: ['Maredsous', 'Passendale', 'Orval'],
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'On lave sa croûte à l’eau salée : des bactéries la rendent orange et très odorante. L’AOP protège son nom depuis 1996.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : quand on flambe une crêpe, tout l’alcool disparaît.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    otherThemes: ['Sciences'],
    difficulty: 'medium',
    explanation:
      'Les flammes s’éteignent quand les vapeurs d’alcool deviennent trop faibles : environ trois quarts restent dans le plat.',
  },
  {
    type: 'choice',
    text: 'Avec quoi les Romains faisaient-ils le garum, leur sauce préférée ?',
    choices: ['Des olives', 'Du poisson', 'Du miel', 'Des figues'],
    rightAnswer: 1,
    otherWordings: [
      'Du poisson fermenté',
      'Du poisson pourri',
      'Entrailles de poisson',
      'Intestins de poisson',
      'Viscères de poisson',
      'Des anchois',
      'Des sardines',
      'Du maquereau',
      'Du thon',
    ],
    otherThemes: ['Histoire'],
    difficulty: 'hard',
    explanation:
      'On laissait fermenter au soleil du poisson et ses entrailles, avec beaucoup de sel. Ça ressemblait au nuoc-mâm.',
  },
  {
    type: 'choice',
    text: 'Quelle racine remplace presque toujours le vrai wasabi, dans nos sushis ?',
    choices: ['Le gingembre', 'Le radis noir', 'Le navet', 'Le raifort'],
    rightAnswer: 3,
    otherWordings: ['Racine de raifort', 'Cran de Bretagne', 'Radis de cheval'],
    difficulty: 'hard',
    explanation:
      'Il pique grâce à la même molécule que le wasabi, mais coûte bien moins cher. Un colorant vert fait le reste.',
  },
  {
    type: 'number',
    text: 'Environ combien de litres de lait faut-il pour faire une meule de parmesan ?',
    rightAnswer: 550,
    margin: 450,
    unit: 'litres',
    difficulty: 'hard',
    explanation:
      'Une meule pèse environ 40 kilos, et chaque kilo de parmesan demande à peu près 14 litres de lait.',
  },
  {
    type: 'number',
    text: 'Un œuf d’autruche équivaut à environ combien d’œufs de poule ?',
    rightAnswer: 24,
    margin: 18,
    unit: 'œufs',
    otherThemes: ['Animaux'],
    difficulty: 'hard',
    explanation:
      'Un œuf d’autruche pèse presque 1,5 kilo, contre environ 60 grammes pour un œuf de poule.',
  },
  {
    type: 'choice',
    text: 'Quel ingrédient fait gonfler la pâte à pain ?',
    choices: ['Le sel', 'L’huile', 'L’eau', 'La levure'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'Ces champignons microscopiques mangent les sucres de la farine et rejettent du gaz, qui forme des bulles dans la pâte.',
  },
  {
    type: 'choice',
    text: 'Quel alcool met-on dans un mojito ?',
    choices: ['La vodka', 'Le rhum', 'Le gin', 'Le whisky'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'C’est l’alcool de la canne à sucre, la grande culture de Cuba, où le mojito est né. On y ajoute de la menthe et du citron vert.',
  },
  {
    type: 'choice',
    text: 'Quelle viennoiserie a la forme d’un quartier de lune ?',
    choices: ['Le croissant', 'La brioche', 'La couque', 'Le cramique'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      '« Croissant » désigne d’abord la Lune qui grandit : le mot vient de « croître ». Son ancêtre, le kipferl, est autrichien.',
  },
  {
    type: 'choice',
    text: 'Quel fruit sec ressemble à un petit cerveau ?',
    choices: ['La noisette', 'La pistache', 'L’amande', 'La noix'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'Sous la coquille, elle a deux moitiés toutes plissées, séparées par une cloison, comme les deux côtés du cerveau.',
  },
  {
    type: 'text',
    text: 'Quel biscuit belge à la cassonade et à la cannelle sert-on souvent avec le café ?',
    rightAnswer: 'Le spéculoos',
    variants: [],
    nearMisses: ['Le cookie', 'Le petit-beurre', 'La galette'],
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'Il doit son goût de caramel à la cassonade. Pour le 6 décembre, on en fait de grands, en forme de saint Nicolas.',
  },
  {
    type: 'text',
    text: 'Quel condiment jaune et piquant est la spécialité de Dijon ?',
    rightAnswer: 'La moutarde',
    variants: [],
    nearMisses: ['La mayonnaise', 'Le curry', 'Le raifort'],
    difficulty: 'easy',
    explanation:
      'On broie ses graines avec du vinaigre ou du jus de raisin vert, que les vignes de Bourgogne donnaient en quantité.',
  },
  {
    type: 'number',
    text: 'Environ combien de calories y a-t-il dans une banane ?',
    rightAnswer: 100,
    margin: 70,
    unit: 'calories',
    difficulty: 'easy',
    explanation:
      'Une banane contient environ 25 grammes de sucres et d’amidon, à 4 calories le gramme. Le reste est surtout de l’eau.',
  },
  {
    type: 'number',
    text: 'Combien de morceaux de sucre de 5 grammes y a-t-il dans une canette de cola ?',
    rightAnswer: 7,
    margin: 6,
    unit: 'morceaux',
    difficulty: 'easy',
    explanation:
      'Une canette de 33 cl contient environ 35 grammes de sucre. L’acidité de la boisson cache une partie du goût sucré.',
  },
  {
    type: 'number',
    text: 'Environ combien de grammes pèse un œuf de poule moyen ?',
    rightAnswer: 60,
    margin: 40,
    unit: 'g',
    difficulty: 'easy',
    explanation: 'Le blanc pèse à peu près 36 grammes, le jaune 18 et la coquille 6.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : les carottes ont toujours été orange.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Les premières carottes cultivées, en Asie centrale, étaient plutôt violettes ou jaunes.',
  },
  {
    type: 'choice',
    text: 'De quel pays vient la feta ?',
    choices: ['La Grèce', 'La Turquie', 'L’Italie', 'L’Espagne'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'La feta se fait avec du lait de brebis, et parfois de chèvre. Depuis 2002, l’Union européenne réserve ce nom à la Grèce.',
  },
  {
    type: 'choice',
    text: 'Quel poisson donne le caviar ?',
    choices: ['L’esturgeon', 'Le saumon', 'Le brochet', 'Le thon'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Le caviar, ce sont ses œufs, salés. Il est cher, car une femelle met souvent près de dix ans avant d’en porter.',
  },
  {
    type: 'choice',
    text: 'Quel légume donne une drôle d’odeur au pipi ?',
    choices: ['L’artichaut', 'L’asperge', 'Le radis', 'L’épinard'],
    rightAnswer: 1,
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'Ton corps transforme un de ses acides en molécules soufrées. Certaines personnes ne sentent rien, à cause de leurs gènes.',
  },
  {
    type: 'choice',
    text: 'Qu’est-ce qu’un cuberdon ?',
    choices: ['Un fromage', 'Un bonbon', 'Une bière', 'Un gâteau'],
    rightAnswer: 1,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'Ce cône mauve à la framboise a une croûte de sucre et un cœur coulant. À Gand, on l’appelle « petit nez ».',
  },
  {
    type: 'text',
    text: 'Quelle soupe espagnole à la tomate se mange froide ?',
    rightAnswer: 'Le gaspacho',
    variants: [],
    nearMisses: ['Le minestrone', 'Le bortsch', 'La paella'],
    difficulty: 'medium',
    explanation:
      'Il vient d’Andalousie, où les étés sont brûlants : on mixe des légumes crus avec de l’huile d’olive et du vinaigre.',
  },
  {
    type: 'text',
    text: 'Quel fromage bleu mûrit dans des caves de l’Aveyron ?',
    rightAnswer: 'Le roquefort',
    variants: [],
    nearMisses: ['Le gorgonzola', 'Le camembert', 'Le comté'],
    difficulty: 'medium',
    explanation:
      'Il mûrit à Roquefort-sur-Soulzon, dans des caves fraîches et humides. Une moisissure y dessine ses veines bleues.',
  },
  {
    type: 'number',
    text: 'Environ combien de grains de café faut-il pour faire un expresso ?',
    rightAnswer: 50,
    margin: 40,
    unit: 'grains',
    difficulty: 'medium',
    explanation:
      'Un expresso demande environ 7 grammes de café, et un grain torréfié pèse à peu près 0,13 gramme.',
  },
  {
    type: 'choice',
    text: 'Quelles pâtes ont la forme de papillons ?',
    choices: ['Les farfalle', 'Les penne', 'Les fusilli', 'Les orecchiette'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      '« Farfalla » veut dire « papillon » en italien. Les penne sont des « plumes », et les orecchiette de « petites oreilles ».',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : les « fortune cookies », ces biscuits à message, viennent de Chine.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation: 'Les fortune cookies sont nés en Californie, d’après une recette japonaise.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : l’épinard est l’aliment le plus riche en fer.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Le boudin noir contient bien plus de fer, et ton corps absorbe mal celui de l’épinard, malgré les muscles de Popeye.',
  },
  {
    type: 'choice',
    text: 'Quelle épice est l’écorce d’un arbre ?',
    choices: ['La muscade', 'La cardamome', 'Le cumin', 'La cannelle'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'On décolle l’écorce intérieure du cannelier : en séchant, elle s’enroule en bâton. Le cumin, lui, est une graine.',
  },
  {
    type: 'choice',
    text: 'Quel organe du veau s’appelle le « ris », en cuisine ?',
    choices: ['La rate', 'Le thymus', 'Les amygdales', 'L’estomac'],
    rightAnswer: 1,
    otherWordings: ['Glande thymus', 'Une glande', 'Une glande du cou'],
    difficulty: 'hard',
    explanation:
      'Cette glande du cou rétrécit quand l’animal grandit : on ne la mange donc que chez les jeunes, comme le veau et l’agneau.',
  },
  {
    type: 'choice',
    text: 'De quelle plante vient le tapioca ?',
    choices: ['Le riz', 'Le sorgho', 'Le soja', 'Le manioc'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'On extrait l’amidon de sa racine, et on en fait de petites perles. Ce sont elles qui flottent dans le « bubble tea ».',
  },
  {
    type: 'text',
    text: 'Quelle soupe de betterave est un plat national en Ukraine ?',
    rightAnswer: 'Le bortsch',
    variants: ['Borscht', 'Borchtch', 'Borshch', 'Borsjt'],
    nearMisses: ['Le goulash', 'Le gaspacho', 'Le minestrone'],
    difficulty: 'hard',
    explanation:
      'Sa couleur rouge vient de la betterave. En 2022, l’Unesco a mis sa version ukrainienne au patrimoine à sauver d’urgence.',
  },
  {
    type: 'text',
    text: 'Quel plat milanais de jarret de veau veut dire « os troué » ?',
    rightAnswer: 'L’osso buco',
    variants: [],
    nearMisses: ['Le saltimbocca', 'Le carpaccio', 'Le risotto'],
    difficulty: 'hard',
    explanation:
      'En italien, « osso » veut dire « os », et « buco », « trou ». Ce trou est plein de moelle, qui fond à la cuisson.',
  },
  {
    type: 'text',
    text: 'Quel agrume doit son nom à un religieux, le frère Clément ?',
    rightAnswer: 'La clémentine',
    variants: [],
    nearMisses: ['La mandarine', 'Le kumquat', 'Le pamplemousse'],
    difficulty: 'hard',
    explanation:
      'Ce frère l’a découverte vers 1900 dans un orphelinat, près d’Oran, en Algérie. C’est une cousine de la mandarine.',
  },
  {
    type: 'number',
    text: 'Environ combien de variétés de pommes de terre trouve-t-on dans les Andes ?',
    rightAnswer: 4000,
    margin: 3000,
    unit: 'variétés',
    difficulty: 'hard',
    explanation:
      'La pomme de terre vient de là : on l’y cultive depuis des milliers d’années, avec des variétés pour chaque altitude.',
  },
  {
    type: 'number',
    text: 'À environ quelle température le sucre devient-il du caramel ?',
    rightAnswer: 170,
    margin: 70,
    unit: '°C',
    difficulty: 'hard',
    explanation:
      'Dès 160 °C environ, le sucre fond, brunit et prend son goût de caramel. Vers 190 °C, il devient amer.',
  },
  {
    type: 'number',
    text: 'Environ combien de bulles s’échappent d’une flûte de champagne ?',
    rightAnswer: 1_000_000,
    margin: 900_000,
    unit: 'bulles',
    otherThemes: ['Sciences'],
    difficulty: 'hard',
    explanation:
      'Le gaz naît d’une seconde fermentation, dans la bouteille. Un physicien de Reims a calculé ce nombre pour une flûte.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : le piment brûle le bec des oiseaux comme il brûle notre bouche.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    otherThemes: ['Animaux'],
    difficulty: 'hard',
    explanation:
      'Les oiseaux ne sentent presque pas la capsaïcine, la molécule qui nous brûle. Ils mangent le piment et sèment ses graines.',
  },
  {
    type: 'choice',
    text: 'Avec quel aliment effaçait-on le crayon, avant l’invention de la gomme ?',
    choices: ['De la mie de pain', 'Du riz cuit', 'Du lard', 'Une pomme de terre'],
    rightAnswer: 0,
    otherWordings: [
      'Mie de pain',
      'La mie',
      'Du pain',
      'Boule de pain',
      'Miettes de pain',
      'De la croûte de pain',
    ],
    difficulty: 'hard',
    explanation:
      'Molle et un peu collante, elle décroche le graphite du papier. En 1770, un Anglais a vu que le caoutchouc effaçait mieux.',
  },
  {
    type: 'choice',
    text: 'Dans les années 1830, quelle sauce vendait-on comme médicament aux États-Unis ?',
    choices: ['La moutarde', 'Le ketchup', 'La mayonnaise', 'Le tabasco'],
    rightAnswer: 1,
    otherWordings: ['La sauce tomate', 'La tomate', 'Le coulis de tomate'],
    otherThemes: ['Sciences'],
    difficulty: 'medium',
    explanation:
      'Un médecin de l’Ohio prétendait que la tomate soignait la diarrhée et l’indigestion. On en a même vendu des pilules.',
  },
  {
    type: 'choice',
    text: 'Que trouve-t-on de vivant dans le « casu marzu », un fromage de Sardaigne ?',
    choices: ['Des fourmis', 'Des asticots', 'Des escargots', 'Des araignées'],
    rightAnswer: 1,
    otherWordings: ['Des vers', 'Des larves', 'Des larves de mouche', 'Des mouches'],
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'Une mouche pond dans le fromage, et ses larves le rendent très crémeux. « Casu marzu » veut dire « fromage pourri ».',
  },
  {
    type: 'choice',
    text: 'En Islande, qu’est-ce que le « hákarl » ?',
    choices: ['Du foie de phoque', 'Du lait de brebis', 'Du pain noir', 'Du requin fermenté'],
    rightAnswer: 3,
    otherWordings: ['Du requin', 'Du requin séché', 'Du requin pourri', 'Du poisson fermenté'],
    otherThemes: ['Géographie'],
    difficulty: 'medium',
    explanation:
      'Frais, ce requin est toxique. On le laisse fermenter des semaines, puis sécher des mois, et il devient mangeable.',
  },
  {
    type: 'choice',
    text: 'D’après la tradition, à quoi servaient les blancs d’œufs dans les couvents portugais ?',
    choices: ['Cirer le sol', 'Amidonner le linge', 'Laver les vitres', 'Coller les livres'],
    rightAnswer: 1,
    otherWordings: [
      'Empeser le linge',
      'Amidonner les habits',
      'Amidonner les robes',
      'Raidir les robes',
      'Clarifier le vin',
    ],
    otherThemes: ['Histoire'],
    difficulty: 'hard',
    explanation:
      'Le blanc d’œuf raidissait les habits des religieuses. Avec les jaunes, on faisait des gâteaux, comme les pastéis de nata.',
  },
];
