import type { ThemeQuestion } from './theme-question';

export const ANIMALS: ThemeQuestion[] = [
  {
    type: 'choice',
    text: 'Quel est le seul mammifère qui vole vraiment, en battant des ailes ?',
    choices: ['L’écureuil volant', 'Le phalanger volant', 'La chauve-souris', 'Le galéopithèque'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Ses ailes sont des mains : une peau tendue entre de très longs doigts. Les trois autres animaux ne font que planer.',
  },
  {
    type: 'text',
    text: 'Quel est le plus grand oiseau du monde ?',
    rightAnswer: 'L’autruche',
    variants: ['Autruche d’Afrique'],
    nearMisses: ['L’émeu', 'Le condor', 'L’albatros'],
    difficulty: 'easy',
    explanation:
      'Elle mesure jusqu’à 2,70 mètres et pèse plus de 100 kilos : trop lourde pour voler, elle court jusqu’à 70 km/h.',
  },
  {
    type: 'choice',
    text: 'De quelle couleur est la peau de l’ours polaire, sous ses poils ?',
    choices: ['Noire', 'Rose', 'Blanche', 'Grise'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Ses poils sont translucides et creux : ils renvoient la lumière et paraissent blancs. En dessous, la peau est bien noire.',
  },
  {
    type: 'number',
    text: 'Combien de vertèbres y a-t-il dans le cou d’une girafe ?',
    rightAnswer: 7,
    margin: 6,
    unit: 'vertèbres',
    difficulty: 'medium',
    explanation:
      'Presque tous les mammifères en ont sept, toi aussi. Mais chez la girafe, chacune mesure plus de 25 centimètres.',
  },
  {
    type: 'choice',
    text: 'Quel animal fait des crottes en forme de cube ?',
    choices: ['Le tatou', 'Le wombat', 'Le porc-épic', 'Le kangourou'],
    rightAnswer: 1,
    otherWordings: ['Wombat commun'],
    otherThemes: ['Insolite'],
    difficulty: 'hard',
    explanation:
      'Son intestin est plus élastique à certains endroits, ce qui forme des angles. Il empile ces cubes pour marquer son territoire.',
  },
  {
    type: 'number',
    text: 'Combien de dents a un chat adulte ?',
    rightAnswer: 30,
    margin: 20,
    unit: 'dents',
    difficulty: 'hard',
    explanation:
      'Un chat en a 16 en haut et 14 en bas, dont quatre canines pour tuer ses proies. Un chien, au museau plus long, en a 42.',
  },
  {
    type: 'choice',
    text: 'Comment s’appelle le petit de la biche ?',
    choices: ['Le marcassin', 'Le chevreau', 'Le faon', 'Le levraut'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Le marcassin est le petit du sanglier, le chevreau celui de la chèvre, et le levraut celui du lièvre.',
  },
  {
    type: 'choice',
    text: 'Quel est l’animal terrestre le plus rapide du monde ?',
    choices: ['Le guépard', 'Le lion', 'L’antilope', 'Le lévrier'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Il dépasse 100 km/h sur quelques centaines de mètres, grâce à son dos très souple et à ses griffes qui accrochent le sol.',
  },
  {
    type: 'text',
    text: 'Quel est le plus grand animal du monde ?',
    rightAnswer: 'La baleine bleue',
    variants: ['Rorqual bleu', 'Baleine'],
    nearMisses: ['Le cachalot', 'Le requin-baleine', 'L’éléphant'],
    difficulty: 'easy',
    explanation:
      'Elle peut mesurer 30 mètres et peser 150 tonnes, autant que 25 éléphants. L’eau aide à porter ce poids énorme.',
  },
  {
    type: 'number',
    text: 'Combien de bras a une pieuvre ?',
    rightAnswer: 8,
    margin: 4,
    unit: 'bras',
    difficulty: 'easy',
    explanation:
      'Le mot « poulpe », son autre nom, veut dire « plusieurs pieds » en grec. Le calmar a huit bras aussi, plus deux tentacules.',
  },
  {
    type: 'choice',
    text: 'Quel mammifère pond des œufs ?',
    choices: ['Koala', 'Castor', 'Loutre', 'Ornithorynque'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'Avec les échidnés, c’est le seul mammifère à pondre. Ses petits boivent pourtant du lait, qui coule sur le ventre de leur mère.',
  },
  {
    type: 'choice',
    text: 'Quel oiseau sait voler en marche arrière ?',
    choices: ['Le martinet', 'Le colibri', 'L’hirondelle', 'Le faucon'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Ses ailes pivotent à l’épaule et dessinent des 8 : elles peuvent pousser l’air vers l’avant comme vers l’arrière.',
  },
  {
    type: 'number',
    text: 'Jusqu’à combien de mois une éléphante peut-elle porter son petit ?',
    rightAnswer: 22,
    margin: 12,
    unit: 'mois',
    difficulty: 'medium',
    explanation:
      'C’est la plus longue gestation des mammifères terrestres. À la naissance, l’éléphanteau pèse déjà environ 100 kilos.',
  },
  {
    type: 'text',
    text: 'Quel petit poisson nage debout, avec un mâle qui porte les œufs dans une poche ?',
    rightAnswer: 'L’hippocampe',
    variants: ['Cheval de mer'],
    nearMisses: ['L’hippopotame', 'Le dragon de mer'],
    difficulty: 'medium',
    explanation:
      'En grec, « hippos » veut dire « cheval » : sa tête y ressemble. Le mâle porte les œufs quelques semaines, jusqu’à la naissance.',
  },
  {
    type: 'choice',
    text: 'À part les singes, quel animal a des empreintes digitales presque identiques aux nôtres ?',
    choices: ['Le koala', 'Le raton laveur', 'Le panda roux', 'Le castor'],
    rightAnswer: 0,
    otherWordings: ['Ours koala'],
    otherThemes: ['Insolite'],
    difficulty: 'hard',
    explanation:
      'Ces petites crêtes de peau l’aident sans doute à saisir les branches et à bien sentir les feuilles qu’il choisit.',
  },
  {
    type: 'choice',
    text: 'Quel oiseau a la plus grande envergure ?',
    choices: ['Le condor des Andes', 'Le pélican blanc', 'Le marabout', 'L’albatros hurleur'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'Ses ailes ouvertes peuvent dépasser 3 mètres. Longues et étroites, elles le font planer des heures au-dessus de l’océan.',
  },
  {
    type: 'number',
    text: 'En quelle année la brebis clonée Dolly est-elle née ?',
    rightAnswer: 1996,
    margin: 20,
    otherThemes: ['Sciences'],
    difficulty: 'hard',
    explanation:
      'Dolly est née en Écosse, le 5 juillet. C’est le premier mammifère cloné à partir d’une cellule d’un animal adulte.',
  },
  {
    type: 'text',
    text: 'Quel cousin de la girafe a les pattes rayées comme un zèbre ?',
    rightAnswer: 'L’okapi',
    variants: [],
    nearMisses: ['Le zèbre', 'L’antilope', 'Le tapir'],
    difficulty: 'hard',
    explanation:
      'Ses rayures le camouflent sans doute dans la forêt du Congo, où il vit. Comme la girafe, il a une très longue langue.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : un escargot peut avoir des milliers de dents.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'Les dents de l’escargot sont minuscules et rangées sur sa langue, la radula. Il s’en sert comme d’une râpe pour manger.',
  },
  {
    type: 'choice',
    text: 'Quel animal construit des barrages sur les rivières ?',
    choices: ['La loutre', 'Le castor', 'Le ragondin', 'Le rat musqué'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Le barrage fait monter l’eau : l’entrée de sa hutte reste sous la surface, à l’abri des loups et des ours.',
  },
  {
    type: 'text',
    text: 'Quel animal noir et blanc passe ses journées à manger du bambou ?',
    rightAnswer: 'Le panda',
    variants: ['Panda géant', 'Grand panda'],
    nearMisses: ['Panda roux', 'Koala'],
    difficulty: 'easy',
    explanation:
      'Le bambou le nourrit si mal qu’il doit en manger plus de dix kilos par jour, pendant dix heures ou plus.',
  },
  {
    type: 'number',
    text: 'Combien de jours une poule couve-t-elle ses œufs avant l’éclosion ?',
    rightAnswer: 21,
    margin: 12,
    unit: 'jours',
    difficulty: 'easy',
    explanation:
      'La poule garde ses œufs à environ 38 °C pendant trois semaines. L’autruche, aux œufs bien plus gros, en met six.',
  },
  {
    type: 'choice',
    text: 'Quel animal tue le plus d’êtres humains chaque année ?',
    choices: ['Le moustique', 'Le serpent', 'Le requin', 'L’hippopotame'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Il transmet des maladies : à lui seul, le paludisme tue plus de 600 000 personnes par an. Les requins en tuent une dizaine.',
  },
  {
    type: 'choice',
    text: 'Quel animal tient parfois la patte d’un autre pour ne pas dériver en dormant ?',
    choices: ['Le lamantin', 'Le phoque', 'La loutre de mer', 'Le manchot'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'Elle dort sur le dos, à la surface de l’eau. Elle s’enroule aussi dans de grandes algues, qui lui servent d’ancre.',
  },
  {
    type: 'number',
    text: 'Jusqu’à combien de kilomètres peut-on entendre un lion rugir ?',
    rightAnswer: 8,
    margin: 7,
    unit: 'km',
    difficulty: 'medium',
    explanation:
      'Le lion prévient ainsi ses rivaux et retrouve sa troupe. De près, il rugit à 114 décibels, comme un concert de rock.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : il existe un mille-pattes qui a vraiment plus de mille pattes.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'Une espèce trouvée en Australie, à 60 mètres sous terre, en a jusqu’à 1 306. Avant elle, le record était de 750.',
  },
  {
    type: 'text',
    text: 'Quel animal minuscule, à huit pattes, peut survivre dans le vide de l’espace ?',
    rightAnswer: 'Le tardigrade',
    variants: ['Ourson d’eau'],
    nearMisses: ['Acarien', 'Tique'],
    otherThemes: ['Sciences'],
    difficulty: 'hard',
    explanation:
      'Il se dessèche, se met en boule et cesse presque de vivre. En 2007, certains ont survécu dix jours hors d’un satellite.',
  },
  {
    type: 'number',
    text: 'Environ combien de kilomètres une sterne arctique parcourt-elle chaque année ?',
    rightAnswer: 70_000,
    margin: 60_000,
    unit: 'km',
    difficulty: 'hard',
    explanation:
      'La sterne arctique vole de l’Arctique à l’Antarctique et retour, avec de grands détours : elle suit l’été d’un pôle à l’autre.',
  },
  {
    type: 'choice',
    text: 'Laquelle de ces races n’est pas un berger belge ?',
    choices: ['Le malinois', 'Le laekenois', 'Le groenendael', 'Le beauceron'],
    rightAnswer: 3,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'C’est un berger français. Le quatrième berger belge est le tervueren : les quatre portent le nom d’un lieu de chez nous.',
  },
  {
    type: 'choice',
    text: 'Que mange surtout un koala ?',
    choices: ['De l’eucalyptus', 'Du bambou', 'Des fourmis', 'Des poissons'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Ces feuilles sont toxiques, mais son foie les supporte. Elles nourrissent si peu que l’animal dort jusqu’à 20 heures par jour.',
  },
  {
    type: 'choice',
    text: 'Comment s’appelle le cri de l’éléphant ?',
    choices: ['Le brame', 'Le barrissement', 'Le feulement', 'Le hennissement'],
    rightAnswer: 1,
    otherThemes: ['Mots et expressions'],
    difficulty: 'easy',
    explanation:
      'On dit que l’éléphant barrit, en soufflant dans sa trompe. Le cerf brame, le tigre feule et le cheval hennit.',
  },
  {
    type: 'text',
    text: 'Quel cousin du chameau n’a qu’une seule bosse ?',
    rightAnswer: 'Le dromadaire',
    variants: [],
    nearMisses: ['Le lama', 'L’alpaga', 'Le zébu'],
    difficulty: 'easy',
    explanation:
      'Le chameau d’Asie en a deux. Ces bosses ne contiennent pas d’eau, mais de la graisse, une réserve pour les jours sans manger.',
  },
  {
    type: 'number',
    text: 'Environ combien d’abeilles vivent dans une ruche en été ?',
    rightAnswer: 50_000,
    margin: 40_000,
    unit: 'abeilles',
    difficulty: 'easy',
    explanation:
      'En été, la reine pond jusqu’à 2 000 œufs par jour. En hiver, la ruche ne compte plus qu’environ 10 000 abeilles.',
  },
  {
    type: 'choice',
    text: 'Quelle femelle dévore parfois le mâle pendant l’accouplement ?',
    choices: ['La libellule', 'La coccinelle', 'La mante religieuse', 'La cigale'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Ce repas l’aide à pondre plus d’œufs. Son nom vient de ses pattes avant, repliées comme des mains qui prient.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : c’est la couleur rouge qui énerve les taureaux.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Les taureaux distinguent mal le rouge : c’est le mouvement de la cape qui les fait charger.',
  },
  {
    type: 'number',
    text: 'Combien de poches a l’estomac d’une vache ?',
    rightAnswer: 4,
    margin: 3,
    unit: 'poches',
    difficulty: 'easy',
    explanation:
      'L’herbe est dure à digérer : la vache la remâche, et ses quatre poches s’appellent panse, bonnet, feuillet et caillette.',
  },
  {
    type: 'choice',
    text: 'À quel groupe d’animaux appartiennent les araignées ?',
    choices: ['Les insectes', 'Les arachnides', 'Les crustacés', 'Les mollusques'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Les araignées ont huit pattes, alors que les insectes en ont six. Les scorpions et les acariens sont aussi des arachnides.',
  },
  {
    type: 'text',
    text: 'Quel petit insecte rouge à points noirs passe pour porter bonheur ?',
    rightAnswer: 'La coccinelle',
    variants: ['Bête à bon Dieu'],
    nearMisses: ['Le scarabée', 'L’abeille', 'La libellule'],
    difficulty: 'easy',
    explanation:
      'Elle dévore les pucerons qui abîment les plantes : les jardiniers l’aiment bien. On l’appelle aussi « bête à bon Dieu ».',
  },
  {
    type: 'number',
    text: 'Environ combien de kilos un éléphant d’Afrique mange-t-il en une journée ?',
    rightAnswer: 150,
    margin: 120,
    unit: 'kilos',
    difficulty: 'easy',
    explanation:
      'L’herbe et l’écorce nourrissent peu, et un éléphant les digère mal : il passe jusqu’à 18 heures par jour à manger.',
  },
  {
    type: 'choice',
    text: 'Quel animal peut tourner la tête de 270 degrés ?',
    choices: ['Le flamant rose', 'La chouette', 'Le chat', 'Le caméléon'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Ses yeux ne bougent pas dans son crâne, alors elle tourne la tête. Son cou a 14 vertèbres, deux fois plus que le tien.',
  },
  {
    type: 'choice',
    text: 'Quel est le plus gros rongeur du monde ?',
    choices: ['Le castor', 'Le capybara', 'Le porc-épic', 'Le ragondin'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Il pèse environ 50 kilos, contre une vingtaine pour le castor, le deuxième. Il vit près de l’eau, en Amérique du Sud.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : les chiens voient en noir et blanc.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation: 'Les chiens voient le bleu et le jaune, mais confondent le rouge et le vert.',
  },
  {
    type: 'number',
    text: 'Environ à combien de km/h un faucon pèlerin fonce-t-il en piqué sur sa proie ?',
    rightAnswer: 320,
    margin: 200,
    unit: 'km/h',
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'Le faucon pèlerin monte très haut, puis se laisse tomber, ailes repliées. C’est la vitesse d’un TGV !',
  },
  {
    type: 'choice',
    text: 'Quel oiseau pond ses œufs dans le nid des autres ?',
    choices: ['Le coucou', 'La pie', 'Le merle', 'Le geai'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'L’autre oiseau couve son œuf sans le savoir. À peine né, le petit coucou pousse les autres œufs hors du nid.',
  },
  {
    type: 'text',
    text: 'Quel animal marin porte une longue dent torsadée, comme une licorne ?',
    rightAnswer: 'Le narval',
    variants: [],
    nearMisses: ['Le morse', 'L’espadon', 'Le béluga'],
    difficulty: 'medium',
    explanation:
      'Cette canine pousse à travers la lèvre, surtout chez le mâle. On la vendait jadis comme une corne de licorne.',
  },
  {
    type: 'choice',
    text: 'Quel animal est le Blanc Bleu Belge ?',
    choices: ['Une vache', 'Un mouton', 'Un lapin', 'Un pigeon'],
    rightAnswer: 0,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'Cette race à viande a des muscles énormes, à cause d’une mutation. « Blanc Bleu » vient des couleurs de sa robe.',
  },
  {
    type: 'number',
    text: 'Environ combien de piquants a un hérisson adulte ?',
    rightAnswer: 6000,
    margin: 4000,
    unit: 'piquants',
    difficulty: 'medium',
    explanation:
      'Chaque piquant est un poil transformé, creux et dur. Il en faut des milliers pour protéger tout l’animal roulé en boule.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : certaines tortues peuvent respirer par le derrière.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'En Australie, la tortue de la rivière Fitzroy aspire de l’eau par le derrière, et des poches y captent l’oxygène.',
  },
  {
    type: 'text',
    text: 'Quel gros oiseau de l’île Maurice, incapable de voler, a disparu au XVIIe siècle ?',
    rightAnswer: 'Le dodo',
    variants: ['Dronte', 'Dronte de Maurice'],
    nearMisses: ['Le kiwi', 'Le moa', 'L’émeu'],
    difficulty: 'medium',
    explanation:
      'Des marins hollandais sont arrivés en 1598 : ils l’ont chassé, et leurs rats et leurs cochons ont mangé ses œufs, pondus au sol.',
  },
  {
    type: 'choice',
    text: 'Quel animal terrestre est le plus proche parent de l’éléphant ?',
    choices: ['L’hippopotame', 'Le daman', 'Le rhinocéros', 'Le tapir'],
    rightAnswer: 1,
    otherWordings: ['Daman des rochers', 'Daman du Cap', 'Hyrax'],
    difficulty: 'hard',
    explanation:
      'Il ressemble à une marmotte, mais ses gènes le trahissent. Comme l’éléphant, il a des incisives qui poussent en défenses.',
  },
  {
    type: 'choice',
    text: 'Quel reptile peut courir sur l’eau ?',
    choices: ['L’iguane marin', 'Le basilic', 'Le caméléon', 'Le gecko'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Il court si vite que ses pattes n’ont pas le temps de s’enfoncer. Ses longs doigts frangés frappent l’eau et le portent.',
  },
  {
    type: 'text',
    text: 'Quel mammifère couvert d’écailles se roule en boule quand il a peur ?',
    rightAnswer: 'Le pangolin',
    variants: [],
    nearMisses: ['Le hérisson', 'L’échidné', 'Le fourmilier'],
    difficulty: 'hard',
    explanation:
      'Ses écailles sont en kératine, comme tes ongles. En boule, il forme une armure que même un lion a du mal à ouvrir.',
  },
  {
    type: 'number',
    text: 'Environ à quel âge un requin du Groenland femelle peut-il avoir ses premiers petits ?',
    rightAnswer: 150,
    margin: 120,
    unit: 'ans',
    difficulty: 'hard',
    explanation:
      'Ce requin vit au ralenti dans une eau glacée : il ne grandit que d’environ un centimètre par an, et peut dépasser 270 ans.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays vit l’axolotl sauvage ?',
    choices: ['Le Japon', 'Le Brésil', 'L’Australie', 'Le Mexique'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'L’axolotl sauvage n’existe plus que dans les canaux de Xochimilco, à Mexico. Son nom vient de la langue des Aztèques.',
  },
  {
    type: 'text',
    text: 'Quel carnivore australien rayé, à poche, a disparu en 1936 ?',
    rightAnswer: 'Le tigre de Tasmanie',
    variants: ['Thylacine', 'Loup de Tasmanie', 'Loup marsupial'],
    nearMisses: ['Le diable de Tasmanie', 'Le dingo', 'Le quoll'],
    difficulty: 'hard',
    explanation:
      'Les éleveurs l’accusaient de tuer leurs moutons, et une prime récompensait les chasseurs. Le dernier est mort dans un zoo.',
  },
  {
    type: 'number',
    text: 'Environ combien de coups de bec par seconde un pic donne-t-il quand il tambourine ?',
    rightAnswer: 20,
    margin: 15,
    unit: 'coups',
    difficulty: 'hard',
    explanation:
      'Le pic ne creuse pas, il joue du tambour : ce bruit attire une femelle et défend son territoire. Ça dure à peine une seconde.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : il existe une méduse capable de redevenir jeune.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      'Blessée ou affamée, Turritopsis redevient un polype, la forme de sa jeunesse, puis recommence sa vie.',
  },
  {
    type: 'choice',
    text: 'Chez quel poisson des abysses le mâle se soude-t-il à la femelle ?',
    choices: ['La murène', 'Le mérou', 'Le congre', 'La baudroie'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'Dans le noir des abysses, on se croise rarement : le mâle, minuscule, s’accroche à la femelle et finit par partager son sang.',
  },
  {
    type: 'text',
    text: 'Quel grand singe, cousin du chimpanzé, console souvent par des câlins le perdant d’une dispute ?',
    rightAnswer: 'Le bonobo',
    variants: [],
    nearMisses: ['Le gorille', 'Le babouin', 'L’orang-outan'],
    difficulty: 'hard',
    explanation:
      'Il vit en groupes plutôt paisibles, où les caresses calment les conflits. À l’état sauvage, on ne le trouve qu’en RD Congo.',
  },
  {
    type: 'choice',
    text: 'Quel animal communiquerait en pétant, d’après des chercheurs ?',
    choices: ['Le phoque', 'Le lamantin', 'Le castor', 'Le hareng'],
    rightAnswer: 3,
    otherWordings: ['Hareng de l’Atlantique', 'Hareng du Pacifique', 'Un poisson'],
    difficulty: 'hard',
    explanation:
      'Il lâche des bulles par l’anus, surtout la nuit, avec un bruit que les autres entendent. Le banc resterait ainsi groupé.',
  },
  {
    type: 'choice',
    text: 'En 1987, que portaient des orques du Pacifique sur la tête, comme un chapeau ?',
    choices: ['Une algue', 'Une méduse', 'Un saumon mort', 'Une étoile de mer'],
    rightAnswer: 2,
    otherWordings: ['Un saumon', 'Un poisson', 'Un poisson mort'],
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'Une femelle a commencé, et d’autres l’ont imitée pendant quelques semaines. C’était peut-être un jeu : on n’en est pas sûr.',
  },
  {
    type: 'choice',
    text: 'Que tient le crabe-boxeur dans chaque pince, pour se défendre ?',
    choices: ['Un caillou', 'Un oursin', 'Un coquillage', 'Une anémone de mer'],
    rightAnswer: 3,
    otherWordings: ['Une anémone'],
    difficulty: 'hard',
    explanation:
      'Les tentacules de l’anémone piquent : le crabe l’agite devant ses ennemis, comme un gant de boxe.',
  },
  {
    type: 'choice',
    text: 'En Australie, que mettent des dauphins sur leur nez pour fouiller le fond de la mer ?',
    choices: ['Une coquille', 'Une algue', 'Une feuille', 'Une éponge'],
    rightAnswer: 3,
    otherWordings: ['Une éponge de mer', 'Une éponge marine'],
    difficulty: 'medium',
    explanation:
      'L’éponge protège leur nez des cailloux et des animaux piquants. Cette astuce passe surtout de mère en fille.',
  },
];
