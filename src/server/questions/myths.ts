import type { ThemeQuestion } from './theme-question';

export const MYTHS: ThemeQuestion[] = [
  {
    type: 'choice',
    text: 'Quel dieu grec est le roi de l’Olympe ?',
    choices: ['Hadès', 'Zeus', 'Apollon', 'Poséidon'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Après avoir vaincu les Titans, trois frères ont tiré le monde au sort : à lui le ciel, à Poséidon la mer, à Hadès les Enfers.',
  },
  {
    type: 'text',
    text: 'Quel monstre grec a des serpents à la place des cheveux ?',
    rightAnswer: 'Méduse',
    variants: ['Gorgone'],
    nearMisses: ['Médée', 'L’Hydre', 'La Chimère'],
    difficulty: 'easy',
    explanation:
      'C’est l’une des trois Gorgones : son regard change en pierre. Persée la tue en ne regardant que son reflet dans un bouclier.',
  },
  {
    type: 'choice',
    text: 'Quel personnage est tombé dans la mer en volant trop près du Soleil ?',
    choices: ['Persée', 'Dédale', 'Icare', 'Phaéton'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'La chaleur a fait fondre la cire de ses ailes. Son père, Dédale, les avait fabriquées pour s’enfuir de Crète.',
  },
  {
    type: 'number',
    text: 'Combien de travaux Hercule a-t-il accomplis ?',
    rightAnswer: 12,
    margin: 8,
    unit: 'travaux',
    difficulty: 'easy',
    explanation:
      'Hercule devait se racheter d’un crime en dix travaux. Mais le roi Eurysthée en a refusé deux, et il a fallu les remplacer.',
  },
  {
    type: 'text',
    text: 'Quel dieu nordique se bat avec un marteau ?',
    rightAnswer: 'Thor',
    variants: [],
    nearMisses: ['Odin', 'Loki', 'Tyr'],
    otherThemes: ['Culture pop'],
    difficulty: 'easy',
    explanation:
      'Son marteau, Mjöllnir, revient toujours dans sa main. En anglais, jeudi est le jour de ce dieu : « Thursday ».',
  },
  {
    type: 'choice',
    text: 'Dans quel pays se trouve le Loch Ness, et son fameux monstre ?',
    choices: ['En Islande', 'En Irlande', 'En Norvège', 'En Écosse'],
    rightAnswer: 3,
    otherThemes: ['Insolite', 'Géographie'],
    difficulty: 'easy',
    explanation:
      '« Loch » veut dire « lac » en gaélique écossais. La plus célèbre photo du monstre, en 1934, montrait un sous-marin jouet.',
  },
  {
    type: 'choice',
    text: 'Quel cheval légendaire portait les quatre fils Aymon ?',
    choices: ['Bayard', 'Bucéphale', 'Sleipnir', 'Pégase'],
    rightAnswer: 0,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Ce cheval-fée s’allongeait pour porter les quatre frères. À Dinant, un rocher qu’il aurait fendu d’un coup de sabot a son nom.',
  },
  {
    type: 'number',
    text: 'Combien de muses y a-t-il dans la mythologie grecque ?',
    rightAnswer: 9,
    margin: 6,
    unit: 'muses',
    difficulty: 'medium',
    explanation:
      'Zeus et Mnémosyne, la Mémoire, ont eu ces neuf filles en neuf nuits. Chacune inspire un art ou un savoir, comme l’histoire.',
  },
  {
    type: 'choice',
    text: 'Quelle créature mi-homme, mi-taureau vivait dans le Labyrinthe ?',
    choices: ['Le Cyclope', 'Le Minotaure', 'Le Satyre', 'Le Centaure'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Né d’une reine de Crète et d’un taureau, il dévorait de jeunes Athéniens. Le centaure, lui, est mi-homme, mi-cheval.',
  },
  {
    type: 'text',
    text: 'Comment s’appelle l’épée du roi Arthur ?',
    rightAnswer: 'Excalibur',
    variants: [],
    nearMisses: ['Durandal', 'Joyeuse'],
    difficulty: 'medium',
    explanation:
      'Dans certains récits, Arthur la retire d’un rocher et prouve qu’il est roi. Dans d’autres, la Dame du lac la lui donne.',
  },
  {
    type: 'choice',
    text: 'Lors du Doudou, à Mons, qui combat le dragon ?',
    choices: ['Saint Georges', 'Saint Martin', 'Saint Nicolas', 'Saint Michel'],
    rightAnswer: 0,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'D’après sa légende, ce saint a tué un dragon pour sauver une princesse. À Mons, leur combat s’appelle le Lumeçon.',
  },
  {
    type: 'number',
    text: 'Combien de têtes a Cerbère, le chien des Enfers ?',
    rightAnswer: 3,
    margin: 3,
    unit: 'têtes',
    difficulty: 'easy',
    explanation:
      'Avec ses trois têtes, Cerbère surveille l’entrée des Enfers : les morts ne peuvent plus en sortir.',
  },
  {
    type: 'text',
    text: 'Quel dieu égyptien a une tête de chacal ?',
    rightAnswer: 'Anubis',
    variants: [],
    nearMisses: ['Horus', 'Osiris', 'Seth'],
    difficulty: 'hard',
    explanation:
      'Les chacals rôdaient autour des tombes : les Égyptiens en ont fait un gardien des morts. Il veille aussi sur les momies.',
  },
  {
    type: 'choice',
    text: 'Que reste-t-il au fond de la boîte de Pandore ?',
    choices: ['La vieillesse', 'La jalousie', 'L’espérance', 'La folie'],
    rightAnswer: 2,
    otherThemes: ['Mots et expressions'],
    difficulty: 'hard',
    explanation:
      'Pandore a ouvert la boîte par curiosité, et tous les malheurs en sont sortis. Elle l’a refermée juste à temps pour la garder.',
  },
  {
    type: 'number',
    text: 'Combien d’années Ulysse met-il à rentrer chez lui après la guerre de Troie ?',
    rightAnswer: 10,
    margin: 8,
    unit: 'ans',
    otherThemes: ['Livres et BD'],
    difficulty: 'medium',
    explanation:
      'Ulysse a crevé l’œil du cyclope, un fils de Poséidon : le dieu de la mer se venge. La nymphe Calypso le retient aussi sept ans.',
  },
  {
    type: 'choice',
    text: 'Quel animal a nourri Romulus et Rémus ?',
    choices: ['Une ourse', 'Une chèvre', 'Une jument', 'Une louve'],
    rightAnswer: 3,
    otherThemes: ['Animaux'],
    difficulty: 'medium',
    explanation:
      'Les jumeaux avaient été abandonnés au bord du Tibre. Elle les a allaités, et Romulus a plus tard fondé Rome.',
  },
  {
    type: 'text',
    text: 'Quelle partie du corps d’Achille était son seul point faible ?',
    rightAnswer: 'Le talon',
    variants: ['Son talon', 'Talon d’Achille'],
    nearMisses: ['Le genou', 'La cheville'],
    otherThemes: ['Mots et expressions'],
    difficulty: 'medium',
    explanation:
      'Sa mère l’a tenu par là en le plongeant dans le Styx, un fleuve des Enfers. Le reste de son corps est devenu invulnérable.',
  },
  {
    type: 'choice',
    text: 'Dans la légende juive, de quoi est fait le Golem ?',
    choices: ['De bois', 'D’argile', 'De fer', 'De pierre'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Comme Adam dans la Bible, il est modelé dans la terre. Un rabbin de Prague aurait créé le plus célèbre au XVIe siècle.',
  },
  {
    type: 'number',
    text: 'Combien de pattes a Sleipnir, le cheval d’Odin ?',
    rightAnswer: 8,
    margin: 4,
    unit: 'pattes',
    difficulty: 'hard',
    explanation:
      'Avec huit pattes, Sleipnir est le plus rapide des chevaux : il galope même dans le ciel. Sa mère est le dieu Loki !',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : pour les Grecs anciens, les sirènes avaient une queue de poisson.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Les sirènes que rencontre Ulysse étaient vues comme des femmes-oiseaux. La queue de poisson date du Moyen Âge.',
  },
  {
    type: 'choice',
    text: 'De quoi renaît le phénix ?',
    choices: ['De ses plumes', 'De ses larmes', 'De son œuf', 'De ses cendres'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'Quand il se sent vieux, cet oiseau se laisse brûler dans son nid. Un jeune phénix en sort, et tout recommence.',
  },
  {
    type: 'text',
    text: 'Quel dieu romain rend les gens amoureux avec ses flèches ?',
    rightAnswer: 'Cupidon',
    variants: ['Éros', 'Amour'],
    nearMisses: ['Apollon', 'Vénus', 'Adonis'],
    difficulty: 'easy',
    explanation:
      'C’est le fils de Vénus, la déesse de l’amour. « Cupido » veut dire « désir » en latin. Les Grecs l’appelaient Éros.',
  },
  {
    type: 'number',
    text: 'Combien de rennes tirent le traîneau du Père Noël, avec Rodolphe au nez rouge ?',
    rightAnswer: 9,
    margin: 6,
    unit: 'rennes',
    otherThemes: ['Culture pop'],
    difficulty: 'easy',
    explanation:
      'Un poème de 1823 en citait huit, dont Comète et Cupidon. Rodolphe s’est ajouté en 1939, dans un livre pour enfants.',
  },
  {
    type: 'choice',
    text: 'Que doit pousser Sisyphe en haut d’une colline, pour l’éternité ?',
    choices: ['Un char', 'Un rocher', 'Un tonneau', 'Une charrue'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Sisyphe avait trompé les dieux et la Mort. Pour le punir, le rocher redescend toujours juste avant le sommet.',
  },
  {
    type: 'text',
    text: 'Quel roi changeait en or tout ce qu’il touchait ?',
    rightAnswer: 'Midas',
    variants: ['Le roi Midas'],
    nearMisses: ['Crésus', 'Minos', 'Salomon'],
    difficulty: 'medium',
    explanation:
      'Le dieu Dionysos lui avait accordé ce vœu. Mais même son pain devenait de l’or : il a supplié le dieu de tout annuler.',
  },
  {
    type: 'number',
    text: 'Combien de queues peut avoir, au maximum, un renard magique japonais ?',
    rightAnswer: 9,
    margin: 6,
    unit: 'queues',
    otherThemes: ['Animaux'],
    difficulty: 'medium',
    explanation:
      'Plus ce renard, le kitsune, vieillit et gagne en pouvoir, plus il a de queues. Avec neuf, il aurait au moins mille ans.',
  },
  {
    type: 'choice',
    text: 'Sur quel fleuve la Lorelei attire-t-elle les marins vers les rochers ?',
    choices: ['Le Rhin', 'Le Danube', 'L’Elbe', 'La Seine'],
    rightAnswer: 0,
    otherThemes: ['Géographie'],
    difficulty: 'medium',
    explanation:
      'Le rocher de la Lorelei, haut de 132 mètres, domine en Allemagne un virage étroit du fleuve, longtemps dangereux.',
  },
  {
    type: 'choice',
    text: 'Dans les légendes d’Ardenne, où vivent les nutons ?',
    choices: ['Dans les arbres', 'Dans les étangs', 'Dans les grottes', 'Dans les greniers'],
    rightAnswer: 2,
    otherWordings: [
      'Des grottes',
      'Dans une grotte',
      'Des cavernes',
      'Dans des cavernes',
      'Dans une caverne',
      'Sous la terre',
      'Dans des souterrains',
      'Dans des trous',
    ],
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Plusieurs grottes s’appellent « trou des Nutons ». Ces lutins y réparaient les souliers en échange de nourriture.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : le premier à parler de l’Atlantide a été Homère.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'C’est Platon, environ 360 ans avant J.-C. : l’île y disparaît en un jour et une nuit.',
  },
  {
    type: 'number',
    text: 'Combien sont les Danaïdes, condamnées à remplir un tonneau percé aux Enfers ?',
    rightAnswer: 50,
    margin: 40,
    difficulty: 'hard',
    explanation:
      '« Danaïdes » veut dire « filles de Danaos », et ce roi en avait cinquante. Presque toutes ont tué leur mari, d’où la punition.',
  },
  {
    type: 'choice',
    text: 'Quel dieu grec règne sur la mer, avec un trident ?',
    choices: ['Poséidon', 'Arès', 'Apollon', 'Hermès'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Zeus, Hadès et lui ont tiré le monde au sort : il a eu la mer. Les Romains l’appelaient Neptune.',
  },
  {
    type: 'choice',
    text: 'Quel aliment fait fuir les vampires, d’après la légende ?',
    choices: ['Le poivre', 'Le miel', 'Le citron', 'L’ail'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'Son odeur forte devait chasser les maladies et les mauvais esprits. Le roman « Dracula », en 1897, a rendu l’idée célèbre.',
  },
  {
    type: 'choice',
    text: 'Que garde un lutin irlandais au pied de l’arc-en-ciel ?',
    choices: ['Une potion', 'Une harpe', 'Un dragon', 'Un chaudron d’or'],
    rightAnswer: 3,
    difficulty: 'easy',
    explanation:
      'Ce lutin, le leprechaun, y cache son trésor. Personne ne peut l’atteindre : l’arc-en-ciel recule quand tu avances.',
  },
  {
    type: 'choice',
    text: 'Quel géant n’a qu’un seul œil ?',
    choices: ['Le troll', 'Le cyclope', 'L’ogre', 'Le titan'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Son nom veut dire « œil rond » en grec. Le plus célèbre, Polyphème, enferme Ulysse, qui lui crève son œil pour s’enfuir.',
  },
  {
    type: 'text',
    text: 'Quel hors-la-loi de Sherwood vole les riches pour donner aux pauvres ?',
    rightAnswer: 'Robin des Bois',
    variants: ['Robin Hood'],
    nearMisses: ['Zorro', 'Arsène Lupin', 'Guillaume Tell'],
    difficulty: 'easy',
    explanation:
      'Cet archer anglais se bat contre le shérif de Nottingham. On le chante depuis le Moyen Âge, sans preuve qu’il ait existé.',
  },
  {
    type: 'text',
    text: 'Quel magicien conseille le roi Arthur ?',
    rightAnswer: 'Merlin',
    variants: ['Merlin l’Enchanteur'],
    nearMisses: ['Gandalf', 'Lancelot', 'Perceval'],
    difficulty: 'easy',
    explanation:
      'Il aide Arthur à devenir roi, puis le guide par ses prophéties. Une fée qu’il aimait l’aurait enfermé pour toujours.',
  },
  {
    type: 'number',
    text: 'Combien d’années de malheur un miroir cassé apporte-t-il ?',
    rightAnswer: 7,
    margin: 5,
    unit: 'ans',
    difficulty: 'easy',
    explanation: 'On raconte que les Romains croyaient la vie renouvelée tous les sept ans.',
  },
  {
    type: 'number',
    text: 'Dans la Bible, combien de jours et de nuits la pluie du Déluge tombe-t-elle ?',
    rightAnswer: 40,
    margin: 25,
    unit: 'jours',
    difficulty: 'easy',
    explanation:
      'Dans la Bible, le nombre 40 marque souvent une épreuve : 40 ans dans le désert, ou 40 jours de jeûne pour Jésus.',
  },
  {
    type: 'number',
    text: 'En quelle année devait arriver la fin du monde, d’après une lecture du calendrier maya ?',
    rightAnswer: 2012,
    margin: 12,
    difficulty: 'easy',
    explanation:
      'Un cycle de plus de 5 000 ans de ce calendrier finissait en décembre. Pour les Mayas, un autre devait simplement commencer.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : le yéti vivrait dans l’Himalaya.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Géographie'],
    difficulty: 'easy',
    explanation:
      'Les récits de yéti viennent du Népal et du Tibet. En 2017, on a analysé l’ADN de ses « restes » : presque tous venaient d’ours.',
  },
  {
    type: 'choice',
    text: 'Quelle déesse grecque est née de l’écume de la mer ?',
    choices: ['Artémis', 'Héra', 'Aphrodite', 'Déméter'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      '« Aphros » veut dire « écume » en grec : les Grecs expliquaient ainsi son nom. Les Romains l’appelaient Vénus.',
  },
  {
    type: 'choice',
    text: 'Que rapportent Jason et les Argonautes de leur voyage ?',
    choices: ['Le Graal', 'Le feu sacré', 'Un casque ailé', 'La Toison d’or'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'C’est la peau d’un bélier ailé. Jason devait la ramener de Colchide, au bord de la mer Noire, pour récupérer son trône.',
  },
  {
    type: 'choice',
    text: 'Comment s’appelle le paradis des guerriers vikings ?',
    choices: ['Le Ragnarök', 'Le Valhalla', 'Avalon', 'Midgard'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Les Valkyries y mènent des guerriers morts au combat. Ils s’y entraînent pour le Ragnarök, la bataille de la fin du monde.',
  },
  {
    type: 'choice',
    text: 'Dans la Bible, en quoi la femme de Loth est-elle changée ?',
    choices: ['En pierre', 'En sel', 'En arbre', 'En colombe'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Elle s’est retournée pour voir brûler Sodome, malgré l’interdiction. Près de la mer Morte, une colonne de sel porte son nom.',
  },
  {
    type: 'choice',
    text: 'Quels animaux racontent au dieu Odin tout ce qui se passe ?',
    choices: ['Deux corbeaux', 'Deux loups', 'Deux aigles', 'Deux chats'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      '« Pensée » et « Mémoire » survolent le monde chaque jour, puis lui parlent à l’oreille. Ses deux loups, eux, restent près de lui.',
  },
  {
    type: 'text',
    text: 'Quel titan a volé le feu aux dieux pour le donner aux hommes ?',
    rightAnswer: 'Prométhée',
    variants: [],
    nearMisses: ['Atlas', 'Cronos', 'Épiméthée'],
    difficulty: 'medium',
    explanation:
      'Il avait pitié des hommes, privés de feu. Zeus l’a enchaîné : chaque jour, un aigle mangeait son foie, qui repoussait.',
  },
  {
    type: 'text',
    text: 'Quel dieu hindou a une tête d’éléphant ?',
    rightAnswer: 'Ganesh',
    variants: [],
    nearMisses: ['Shiva', 'Vishnou', 'Krishna'],
    difficulty: 'medium',
    explanation:
      'Son père, Shiva, lui avait coupé la tête sans le reconnaître. Il l’a remplacée par celle d’un éléphant.',
  },
  {
    type: 'number',
    text: 'Dans la Bible, combien de plaies frappent l’Égypte ?',
    rightAnswer: 10,
    margin: 6,
    unit: 'plaies',
    difficulty: 'medium',
    explanation:
      'Le pharaon refusait de libérer les Hébreux. Il n’a cédé qu’après la dixième : la mort des premiers-nés.',
  },
  {
    type: 'number',
    text: 'Combien d’yeux aurait Argus, le géant qui surveille tout ?',
    rightAnswer: 100,
    margin: 70,
    unit: 'yeux',
    difficulty: 'medium',
    explanation:
      'Quand Argus dort, une partie de ses cent yeux reste ouverte. À sa mort, Héra les aurait posés sur les plumes du paon.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : le mot « vendredi » vient de la déesse Vénus.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Mots et expressions'],
    difficulty: 'medium',
    explanation:
      'Vendredi vient du latin « Veneris dies », le « jour de Vénus ». Mardi est celui de Mars, et mercredi celui de Mercure.',
  },
  {
    type: 'choice',
    text: 'Quel arbre géant relie les neuf mondes, chez les Vikings ?',
    choices: ['Yggdrasil', 'Bifröst', 'Fenrir', 'Mjöllnir'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      'C’est un frêne immense, qui porte tous les mondes. Bifröst est un pont, Fenrir un loup et Mjöllnir le marteau de Thor.',
  },
  {
    type: 'choice',
    text: 'Que sont les « macralles », dans la région de Liège ?',
    choices: ['Des lutins', 'Des géants', 'Des sorcières', 'Des fantômes'],
    rightAnswer: 2,
    otherWordings: [
      'Des magiciennes',
      'Des ensorceleuses',
      'Des envoûteuses',
      'Des jeteuses de sorts',
    ],
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'C’est leur nom en wallon. À Vielsalm, en Ardenne, elles tiennent un sabbat chaque été, à la veille de la fête des myrtilles.',
  },
  {
    type: 'choice',
    text: 'Que cherchait Ponce de León en Floride, d’après la légende ?',
    choices: ['Le Graal', 'L’Atlantide', 'La fontaine de Jouvence', 'L’Arche perdue'],
    rightAnswer: 2,
    difficulty: 'hard',
    explanation:
      'Son eau rendrait la jeunesse. Cet Espagnol a exploré la Floride en 1513, mais il ne parle jamais de cette source.',
  },
  {
    type: 'text',
    text: 'Quelle fée à queue de serpent est l’ancêtre légendaire des Lusignan ?',
    rightAnswer: 'Mélusine',
    variants: ['Fée Mélusine'],
    nearMisses: ['Morgane', 'Viviane', 'Carabosse'],
    difficulty: 'hard',
    explanation:
      'Son mari avait promis de ne jamais la voir le samedi. Il l’a surprise au bain, avec sa queue, et elle s’est enfuie.',
  },
  {
    type: 'text',
    text: 'Quelle princesse de Troie prédisait l’avenir, sans que personne ne la croie ?',
    rightAnswer: 'Cassandre',
    variants: [],
    nearMisses: ['Hélène', 'Pénélope', 'Hécube'],
    difficulty: 'hard',
    explanation: 'Apollon l’avait punie ainsi, parce qu’elle avait repoussé ses avances.',
  },
  {
    type: 'text',
    text: 'Quel pays couvert d’or les conquistadors cherchaient-ils en Amérique du Sud ?',
    rightAnswer: 'L’Eldorado',
    variants: [],
    nearMisses: ['Le Pérou', 'L’Atlantide', 'La Bolivie'],
    difficulty: 'hard',
    explanation: 'Le nom, « le Doré », désignait d’abord un chef qui se couvrait de poudre d’or.',
  },
  {
    type: 'number',
    text: 'Dans la Bible, combien d’années Mathusalem a-t-il vécu ?',
    rightAnswer: 969,
    margin: 500,
    unit: 'ans',
    difficulty: 'hard',
    explanation:
      'Aucun personnage de la Bible ne vit plus longtemps : Adam s’arrête à 930 ans. Mathusalem serait mort l’année du Déluge.',
  },
  {
    type: 'number',
    text: 'Combien de voyages en mer fait Sinbad le marin ?',
    rightAnswer: 7,
    margin: 5,
    unit: 'voyages',
    otherThemes: ['Livres et BD'],
    difficulty: 'hard',
    explanation:
      'Dans « Les Mille et Une Nuits », Sinbad raconte un voyage par jour à un pauvre porteur, pendant sept jours.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : dans la Bible, le fruit défendu est une pomme.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'La Genèse dit juste « fruit ». Mais en latin, « malum » veut dire « mal » et « pomme », au choix.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : le kraken s’inspire sans doute d’un animal réel.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Animaux'],
    difficulty: 'hard',
    explanation:
      'Le kraken ressemble au calmar géant, qui peut dépasser dix mètres. On a filmé cet animal dans les profondeurs en 2012.',
  },
  {
    type: 'choice',
    text: 'Comment Thor se déguise-t-il pour tromper le géant Thrym ?',
    choices: ['En berger', 'En corbeau', 'En mariée', 'En vieillard'],
    rightAnswer: 2,
    otherWordings: [
      'Une mariée',
      'En jeune mariée',
      'En femme',
      'Femme',
      'En fiancée',
      'En déesse',
      'En Freyja',
      'Freyja',
    ],
    difficulty: 'hard',
    explanation:
      'Le géant avait volé le marteau de Thor, et exigeait d’épouser la déesse Freyja. Thor est allé au mariage à sa place.',
  },
  {
    type: 'choice',
    text: 'D’habitude, dans quoi vole Baba Yaga, la sorcière des contes russes ?',
    choices: ['Un mortier', 'Un tonneau', 'Une théière', 'Un panier'],
    rightAnswer: 0,
    otherWordings: ['Un mortier géant', 'Un grand mortier', 'Dans un mortier'],
    difficulty: 'hard',
    explanation:
      'C’est un grand bol où l’on pile le grain. La sorcière le conduit avec le pilon, et efface ses traces avec un balai.',
  },
  {
    type: 'choice',
    text: 'Dans un mythe maori, avec quoi Maui frappe-t-il le Soleil pour le ralentir ?',
    choices: ['Une mâchoire', 'Une pagaie', 'Un éclair', 'Une pierre de lave'],
    rightAnswer: 0,
    otherWordings: [
      'Un os',
      'Un os de mâchoire',
      'Un os de sa grand-mère',
      'La mâchoire d’un ancêtre',
    ],
    difficulty: 'hard',
    explanation:
      'C’est celle de sa grand-mère, un os magique. Maui trouvait les journées trop courtes : le Soleil a dû aller moins vite.',
  },
  {
    type: 'choice',
    text: 'En Catalogne, que frappent les enfants à Noël pour avoir des cadeaux ?',
    choices: ['Un sapin', 'Une cloche', 'Un âne en carton', 'Une bûche'],
    rightAnswer: 3,
    otherWordings: [
      'Un tronc',
      'Un tronc d’arbre',
      'Un rondin',
      'Un morceau de bois',
      'Une bûche de bois',
      'Du bois',
    ],
    otherThemes: ['Géographie'],
    difficulty: 'medium',
    explanation:
      'C’est le « tió ». On le nourrit avant Noël, puis on le frappe en chantant, pour qu’il fasse caca des cadeaux.',
  },
  {
    type: 'choice',
    text: 'Dans les contes japonais, que porte le kappa dans le creux de sa tête ?',
    choices: ['Du feu', 'Une perle', 'De l’eau', 'Du riz'],
    rightAnswer: 2,
    otherWordings: ['Eau', 'Un peu d’eau', 'L’eau de sa rivière'],
    difficulty: 'hard',
    explanation:
      'Cette eau fait sa force. Pour le vaincre, salue-le : très poli, il s’incline aussi, et renverse tout.',
  },
];
