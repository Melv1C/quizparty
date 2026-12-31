import type { ThemeQuestion } from './theme-question';

export const TELEVISION: ThemeQuestion[] = [
  {
    type: 'choice',
    text: 'Comment s’appelle le café où se retrouvent les amis de « Friends » ?',
    choices: ['Monk’s Café', 'Café Nervosa', 'MacLaren’s Pub', 'Central Perk'],
    rightAnswer: 3,
    otherThemes: ['Culture pop'],
    difficulty: 'easy',
    explanation:
      'Son nom joue avec Central Park, le grand parc de New York, où se passe la série. Le MacLaren’s est dans « How I Met Your Mother ».',
  },
  {
    type: 'text',
    text: 'Dans quelle ville habite la famille Simpson ?',
    rightAnswer: 'Springfield',
    variants: [],
    nearMisses: ['Shelbyville', 'Quahog', 'South Park'],
    otherThemes: ['Culture pop'],
    difficulty: 'easy',
    explanation:
      'Des dizaines de villes américaines s’appellent ainsi. Le créateur voulait que chacun puisse croire que c’est la sienne.',
  },
  {
    type: 'choice',
    text: 'Dans quelle ville se passe la série « Peaky Blinders » ?',
    choices: ['Liverpool', 'Londres', 'Birmingham', 'Manchester'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'Un vrai gang de Birmingham portait ce nom vers 1900. La série commence en 1919, et invente la famille Shelby.',
  },
  {
    type: 'text',
    text: 'Quel professeur de chimie devient trafiquant dans « Breaking Bad » ?',
    rightAnswer: 'Walter White',
    variants: ['Walter', 'Walt', 'White', 'Mr White', 'Heisenberg'],
    nearMisses: ['Jesse Pinkman', 'Saul Goodman', 'Gus Fring'],
    difficulty: 'medium',
    explanation:
      'Atteint d’un cancer, il fabrique de la drogue pour laisser de l’argent à sa famille. Son nom de trafiquant est Heisenberg.',
  },
  {
    type: 'number',
    text: 'En quelle année la RTBF a-t-elle diffusé le faux reportage « Bye Bye Belgium » ?',
    rightAnswer: 2006,
    margin: 15,
    otherThemes: ['Belgique', 'Insolite'],
    difficulty: 'medium',
    explanation:
      'Le 13 décembre, un faux journal télévisé a annoncé l’indépendance de la Flandre. Beaucoup de téléspectateurs y ont cru.',
  },
  {
    type: 'choice',
    text: 'Dans « La casa de papel », quels noms portent les braqueurs ?',
    choices: ['Des couleurs', 'Des planètes', 'Des villes', 'Des animaux'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Tokyo, Berlin, Nairobi : chacun cache son vrai nom aux autres, pour que personne ne puisse dénoncer la bande.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays est née l’émission « Big Brother » ?',
    choices: ['Aux États-Unis', 'En Espagne', 'En Suède', 'Aux Pays-Bas'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'Le Néerlandais John de Mol a créé l’émission en 1999. « Big Brother » est le chef qui surveille tout dans le roman « 1984 ».',
  },
  {
    type: 'text',
    text: 'Quelle série coréenne de 2021 transforme des jeux d’enfants en jeux mortels ?',
    rightAnswer: 'Squid Game',
    variants: ['Le jeu du calamar'],
    nearMisses: ['Alice in Borderland', 'All of Us Are Dead', 'Hunger Games'],
    otherThemes: ['Culture pop'],
    difficulty: 'easy',
    explanation:
      'Son titre vient d’un vrai jeu d’enfants coréens : on dessine une sorte de calmar par terre, et on s’y bouscule.',
  },
  {
    type: 'number',
    text: 'Combien de saisons compte la série « Game of Thrones » ?',
    rightAnswer: 8,
    margin: 5,
    unit: 'saisons',
    difficulty: 'easy',
    explanation:
      'La série a duré de 2011 à 2019, avec 73 épisodes. Elle a rattrapé les livres qu’elle adapte, puis inventé sa propre fin.',
  },
  {
    type: 'choice',
    text: 'Dans la série « Dexter », que Dexter analyse-t-il pour la police ?',
    choices: ['Le sang', 'Les balles', 'Les empreintes', 'L’écriture'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'La forme des taches montre comment un crime a eu lieu. Dexter s’y connaît : il est lui-même un tueur, qui vise les meurtriers.',
  },
  {
    type: 'number',
    text: 'En quelle année est née l’émission « Questions pour un champion » ?',
    rightAnswer: 1988,
    margin: 20,
    difficulty: 'medium',
    explanation:
      'FR3, devenue France 3, a adapté un jeu anglais, « Going for Gold ». Julien Lepers a présenté l’émission pendant 27 ans.',
  },
  {
    type: 'choice',
    text: 'Quel magazine de la RTBF filmait la vie des gens sans commentaire, dès 1985 ?',
    choices: ['Faits divers', 'Strip-tease', 'Au nom de la loi', 'Autant savoir'],
    rightAnswer: 1,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Son titre dit l’idée : mettre la vie des gens à nu. Jean Libon et Marco Lamensch ont créé ce magazine.',
  },
  {
    type: 'text',
    text: 'Dans quelle ville se passe la série « Stranger Things » ?',
    rightAnswer: 'Hawkins',
    variants: [],
    nearMisses: ['Derry', 'Riverdale', 'Twin Peaks'],
    difficulty: 'hard',
    explanation:
      'Cette petite ville de l’Indiana est inventée. Un laboratoire secret y a ouvert un passage vers un monde parallèle.',
  },
  {
    type: 'number',
    text: 'Combien de Télétubbies y a-t-il ?',
    rightAnswer: 4,
    margin: 3,
    unit: 'Télétubbies',
    difficulty: 'easy',
    explanation:
      'Du plus grand au plus petit : Tinky Winky le violet, Dipsy le vert, Laa-Laa la jaune et Po la rouge.',
  },
  {
    type: 'choice',
    text: 'Quel numéro porte le héros de la série « Le Prisonnier » ?',
    choices: ['Le 13', 'Le 101', 'Le 2', 'Le 6'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'Dans le Village, un numéro remplace le nom de chacun. Le Numéro 2 dirige, et veut savoir pourquoi le 6 a démissionné.',
  },
  {
    type: 'choice',
    text: 'Quel acteur jouait le lieutenant Columbo ?',
    choices: ['Peter Falk', 'Raymond Burr', 'Tom Selleck', 'Telly Savalas'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Il a joué Columbo de 1968 à 2003. Telly Savalas jouait Kojak, Raymond Burr « L’Homme de fer », et Tom Selleck, Magnum.',
  },
  {
    type: 'text',
    text: 'Quel médecin de série marche avec une canne et avale des antidouleurs ?',
    rightAnswer: 'Dr House',
    variants: ['House', 'Gregory House', 'Docteur House'],
    nearMisses: ['Dr Ross', 'Dr Mamour', 'Dr Watson'],
    difficulty: 'medium',
    explanation:
      'Un caillot de sang lui a abîmé la cuisse : d’où la canne et les antidouleurs. Hugh Laurie joue ce génie de mauvaise humeur.',
  },
  {
    type: 'choice',
    text: 'Quels pays relie le pont de la série policière « The Bridge », sortie en 2011 ?',
    choices: ['Norvège et Danemark', 'Suède et Norvège', 'Danemark et Suède', 'Finlande et Suède'],
    rightAnswer: 2,
    otherThemes: ['Géographie'],
    difficulty: 'hard',
    explanation:
      'C’est le pont de l’Øresund, entre Copenhague et Malmö. On trouve un corps pile sur la frontière : les deux polices enquêtent.',
  },
  {
    type: 'number',
    text: 'Combien d’épisodes compte la série « Kaamelott » ?',
    rightAnswer: 458,
    margin: 250,
    unit: 'épisodes',
    otherThemes: ['Mythes et légendes'],
    difficulty: 'hard',
    explanation:
      'La série a duré six saisons, de 2005 à 2009. Au début, les épisodes sont très courts : moins de quatre minutes.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : « Plus belle la vie » se passe à Nice.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation: 'L’histoire se passe à Marseille, dans un quartier inventé : le Mistral.',
  },
  {
    type: 'choice',
    text: 'Quel animal est Patrick, le meilleur ami de Bob l’éponge ?',
    choices: ['Une étoile de mer', 'Un crabe', 'Un poulpe', 'Un oursin'],
    rightAnswer: 0,
    otherThemes: ['Animaux'],
    difficulty: 'easy',
    explanation:
      'En anglais, il s’appelle Patrick Star, et « star » veut dire « étoile ». Le crabe, c’est Krabs, le patron de Bob.',
  },
  {
    type: 'text',
    text: 'Quelle famille de série, toute vêtue de noir, a une fille nommée Mercredi ?',
    rightAnswer: 'La famille Addams',
    variants: ['Addams', 'Addams Family'],
    nearMisses: ['La famille Munster', 'Les Simpson', 'Les Tudor'],
    otherThemes: ['Culture pop'],
    difficulty: 'easy',
    explanation:
      'Charles Addams l’a dessinée dès 1938. Mercredi doit son nom à une comptine, où l’enfant du mercredi est plein de chagrin.',
  },
  {
    type: 'number',
    text: 'Combien de jours dure normalement l’aventure de « Koh-Lanta » ?',
    rightAnswer: 40,
    margin: 25,
    unit: 'jours',
    difficulty: 'easy',
    explanation:
      'L’émission élimine un candidat tous les deux ou trois jours : il faut presque six semaines pour trouver le gagnant.',
  },
  {
    type: 'choice',
    text: 'Dans « The Last of Us », qu’est-ce qui change les humains en monstres ?',
    choices: ['Un virus', 'Une bactérie', 'Un champignon', 'Un gaz'],
    rightAnswer: 2,
    otherThemes: ['Culture pop'],
    difficulty: 'medium',
    explanation:
      'Le cordyceps existe vraiment : il prend le contrôle de fourmis avant de les tuer.',
  },
  {
    type: 'choice',
    text: 'Quelle troupe comique est à l’origine du mot « spam » pour les e-mails ?',
    choices: ['Les Nuls', 'Les Monty Python', 'Les Muppets', 'Les Inconnus'],
    rightAnswer: 1,
    otherThemes: ['Mots et expressions'],
    difficulty: 'medium',
    explanation:
      'Dans leur sketch, le jambon Spam est dans tous les plats et couvre les conversations, comme ces e-mails que personne ne veut.',
  },
  {
    type: 'number',
    text: 'Combien de joueurs commencent les épreuves de « Squid Game » ?',
    rightAnswer: 456,
    margin: 300,
    unit: 'joueurs',
    difficulty: 'medium',
    explanation:
      'Chaque joueur vaut 100 millions de wons, soit 45,6 milliards en tout. Le héros, Gi-hun, porte le dernier numéro : le 456.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : l’acteur de Mr Bean, Rowan Atkinson, a étudié l’ingénierie à Oxford.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Après des études à Newcastle, Rowan Atkinson a obtenu à Oxford un master en génie électrique, et y a joué des sketchs.',
  },
  {
    type: 'choice',
    text: 'Dans la série flamande « Clan », qui quatre sœurs veulent-elles tuer ?',
    choices: ['Leur père', 'Leur patron', 'Leur voisin', 'Leur beau-frère'],
    rightAnswer: 3,
    otherWordings: ['Beau-frère', 'Le mari de leur sœur', 'Le mari d’une sœur', 'Leur beauf'],
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Il rend leur cinquième sœur malheureuse, et elles ratent leur coup plusieurs fois. La série « Bad Sisters » reprend l’histoire.',
  },
  {
    type: 'text',
    text: 'Quel nom porte la famille qui se dispute un empire des médias dans « Succession » ?',
    rightAnswer: 'Roy',
    variants: ['La famille Roy', 'Logan Roy'],
    nearMisses: ['Murdoch', 'Carrington', 'Ewing'],
    difficulty: 'hard',
    explanation:
      'Ce nom fait penser au mot « roi ». Logan Roy dirige l’empire, et ses enfants se disputent sa place.',
  },
  {
    type: 'number',
    text: 'Combien d’épisodes compte la série policière allemande « Derrick » ?',
    rightAnswer: 281,
    margin: 200,
    unit: 'épisodes',
    difficulty: 'hard',
    explanation:
      'La série a duré de 1974 à 1998, toujours avec Horst Tappert dans le rôle de Derrick : environ un épisode par mois.',
  },
  {
    type: 'choice',
    text: 'Dans quel lieu se passe la série « Grey’s Anatomy » ?',
    choices: ['Un hôpital', 'Un lycée', 'Un tribunal', 'Une prison'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Meredith Grey y est chirurgienne, à Seattle. Le titre joue sur celui d’un vieux livre de médecine, « Gray’s Anatomy ».',
  },
  {
    type: 'choice',
    text: 'Quel animal est l’emblème des Stark, dans « Game of Thrones » ?',
    choices: ['Le lion', 'Le loup', 'Le cerf', 'Le dragon'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Les enfants Stark en adoptent chacun un. Le lion est aux Lannister, le cerf aux Baratheon, et le dragon aux Targaryen.',
  },
  {
    type: 'choice',
    text: 'De quelle race est Scooby-Doo ?',
    choices: ['Berger allemand', 'Dogue allemand', 'Saint-bernard', 'Labrador'],
    rightAnswer: 1,
    otherThemes: ['Animaux'],
    difficulty: 'easy',
    explanation:
      'Une éleveuse a décrit le dogue parfait à son dessinateur. Il a fait l’inverse : jambes arquées, dos bossu et gros menton.',
  },
  {
    type: 'choice',
    text: 'Quel acteur est le héros de la série « Lupin » ?',
    choices: ['Jean Dujardin', 'Omar Sy', 'Tahar Rahim', 'Pio Marmaï'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Il joue Assane Diop, un voleur qui prend pour modèle Arsène Lupin, le héros des romans de Maurice Leblanc.',
  },
  {
    type: 'text',
    text: 'Quel fils Simpson dit « Ay, caramba ! » ?',
    rightAnswer: 'Bart Simpson',
    variants: ['Bart'],
    nearMisses: ['Homer Simpson', 'Milhouse', 'Nelson'],
    difficulty: 'easy',
    explanation:
      'C’est un cri de surprise, en espagnol. Avec les lettres de « Bart », on écrit aussi « brat », « sale gosse » en anglais.',
  },
  {
    type: 'text',
    text: 'Quelle petite exploratrice parle avec son sac à dos ?',
    rightAnswer: 'Dora l’exploratrice',
    variants: ['Dora'],
    nearMisses: ['Heidi', 'Peppa Pig', 'Fifi Brindacier'],
    difficulty: 'easy',
    explanation:
      'Son sac lui donne des objets utiles. Et son prénom se cache dans « exploradora », « exploratrice » en espagnol.',
  },
  {
    type: 'number',
    text: 'Combien de saisons compte la série « Friends » ?',
    rightAnswer: 10,
    margin: 6,
    unit: 'saisons',
    difficulty: 'easy',
    explanation:
      'La série a duré de 1994 à 2004, avec une saison par an. Chaque saison compte environ 24 épisodes.',
  },
  {
    type: 'number',
    text: 'Combien étaient les tout premiers Power Rangers, au début de la série ?',
    rightAnswer: 5,
    margin: 4,
    unit: 'Rangers',
    difficulty: 'easy',
    explanation:
      'Il y en avait un par couleur : rouge, rose, noir, bleu et jaune. Tommy, le Ranger vert, est arrivé un peu plus tard.',
  },
  {
    type: 'number',
    text: 'Combien d’épisodes compte la série « Breaking Bad » ?',
    rightAnswer: 62,
    margin: 40,
    unit: 'épisodes',
    difficulty: 'easy',
    explanation:
      'Il y a 7 épisodes dans la première saison, 13 dans chacune des trois suivantes, et 16 dans la dernière.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : dans « Star Trek », Spock est à moitié humain.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Sa mère, Amanda, est humaine, et son père, Sarek, est vulcain. Spock est donc partagé entre émotions et logique.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays se passe la série « Downton Abbey » ?',
    choices: ['L’Irlande', 'L’Angleterre', 'L’Écosse', 'Les États-Unis'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'La série suit une famille noble et ses domestiques, à partir de 1912, dans un château du Yorkshire, au nord du pays.',
  },
  {
    type: 'choice',
    text: 'Quel est le métier de Saul Goodman, dans « Better Call Saul » ?',
    choices: ['Médecin', 'Banquier', 'Avocat', 'Policier'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'Il défend surtout des escrocs. Son nom d’avocat se lit « It’s all good, man » : « tout va bien, mec ».',
  },
  {
    type: 'choice',
    text: 'Dans quelle région se passe la série belge « La Trêve » ?',
    choices: ['Le Hainaut', 'La Hesbaye', 'L’Ardenne', 'La Campine'],
    rightAnswer: 2,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'Un jeune footballeur y est retrouvé mort dans la Semois. Le village de l’histoire, Heiderfeld, est inventé.',
  },
  {
    type: 'choice',
    text: 'Quelle est la marque de KITT, la voiture qui parle de « K 2000 » ?',
    choices: ['Ferrari', 'Ford', 'Chevrolet', 'Pontiac'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'KITT est une Pontiac Firebird Trans Am noire, un modèle sorti en 1982, la même année que la série.',
  },
  {
    type: 'text',
    text: 'Quel détective à moustache roule en Ferrari à Hawaï ?',
    rightAnswer: 'Magnum',
    variants: ['Thomas Magnum', 'Magnum P.I.'],
    nearMisses: ['Columbo', 'MacGyver', 'Kojak'],
    difficulty: 'medium',
    explanation:
      'La Ferrari n’est pas à lui : elle est à Robin Masters, un riche écrivain. Magnum loge chez lui et veille sur sa maison.',
  },
  {
    type: 'text',
    text: 'Quel héros de série s’en sort toujours avec un couteau suisse et du ruban adhésif ?',
    rightAnswer: 'MacGyver',
    variants: ['Angus MacGyver', 'McGuyver', 'McGiver', 'MacGuiver'],
    nearMisses: ['Magnum', 'Columbo', 'Michael Knight'],
    difficulty: 'medium',
    explanation:
      'Il déteste les armes à feu, et préfère la science et le bricolage. « To MacGyver » est même devenu un verbe anglais.',
  },
  {
    type: 'text',
    text: 'Quelle série anglaise suit un voyageur du temps dans une cabine de police bleue ?',
    rightAnswer: 'Doctor Who',
    variants: ['Dr Who'],
    nearMisses: ['Dr House', 'Star Trek', 'Sherlock'],
    difficulty: 'medium',
    explanation:
      'Son héros se fait appeler le Docteur, et personne ne connaît son vrai nom. Sa cabine est plus grande à l’intérieur.',
  },
  {
    type: 'number',
    text: 'En quelle année la télévision belge a-t-elle commencé à émettre ?',
    rightAnswer: 1953,
    margin: 20,
    otherThemes: ['Belgique', 'Histoire'],
    difficulty: 'medium',
    explanation:
      'C’était le 31 octobre, avec un programme en français et un en néerlandais. L’INR est devenu plus tard la RTBF et la VRT.',
  },
  {
    type: 'number',
    text: 'Combien de mètres de long mesure le fort Boyard ?',
    rightAnswer: 68,
    margin: 40,
    unit: 'm',
    otherThemes: ['Art et monuments'],
    difficulty: 'medium',
    explanation:
      'C’est presque la longueur d’un Boeing 747. Le fort, tout en ovale, fait environ 31 mètres de large et 20 de haut.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : « La Petite Maison dans la prairie » s’inspire d’une enfance réelle.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Livres et BD'],
    difficulty: 'medium',
    explanation:
      'Laura Ingalls a vraiment existé : elle a raconté dans ses livres son enfance chez les pionniers, dans les années 1870.',
  },
  {
    type: 'choice',
    text: 'De quelle planète vient Alf ?',
    choices: ['Vulcain', 'Krypton', 'Tatooine', 'Melmac'],
    rightAnswer: 3,
    otherWordings: ['Planète Melmac'],
    difficulty: 'hard',
    explanation:
      'Alf a fui Melmac avant son explosion. Vulcain est la planète de Spock, Krypton celle de Superman, et Tatooine celle de Luke.',
  },
  {
    type: 'choice',
    text: 'Quelle série danoise suit une femme devenue Première ministre ?',
    choices: ['Borgen', 'The Killing', 'The Rain', 'Rita'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      '« Borgen », « le château », est le surnom du palais où travaillent le Premier ministre et le parlement danois.',
  },
  {
    type: 'choice',
    text: 'Quelle tarte l’agent Cooper adore-t-il, dans « Twin Peaks » ?',
    choices: ['Aux pommes', 'Au citron', 'Aux noix de pécan', 'Aux cerises'],
    rightAnswer: 3,
    otherWordings: ['Cerises', 'Tarte aux cerises', 'Tarte à la cerise', 'À la cerise'],
    difficulty: 'hard',
    explanation:
      'Cooper en mange au Double R, le café de la ville, avec un café bien noir. Le vrai café du tournage en sert toujours.',
  },
  {
    type: 'text',
    text: 'Quelle série suit le publicitaire Don Draper, à New York ?',
    rightAnswer: 'Mad Men',
    variants: [],
    nearMisses: ['Suits', 'The Office', 'Succession'],
    difficulty: 'hard',
    explanation:
      'Le titre joue sur Madison Avenue, l’avenue des agences de publicité, et sur « mad », « fou » en anglais.',
  },
  {
    type: 'text',
    text: 'Quel mafieux du New Jersey va chez une psychiatre, dans une série de 1999 ?',
    rightAnswer: 'Tony Soprano',
    variants: ['Soprano', 'Les Soprano', 'The Sopranos'],
    nearMisses: ['Al Capone', 'Tony Montana', 'Vito Corleone'],
    difficulty: 'hard',
    explanation:
      'La pression lui donne des crises de panique. Il en parle au docteur Melfi, en cachette de sa bande.',
  },
  {
    type: 'text',
    text: 'Quelle série française suit des espions de la DGSE sous de fausses identités ?',
    rightAnswer: 'Le Bureau des légendes',
    variants: [],
    nearMisses: ['Engrenages', 'Homeland', 'Dix pour cent'],
    difficulty: 'hard',
    explanation:
      'Dans le jargon des espions, une « légende » est une fausse vie inventée. Ce bureau s’occupe des agents qui en ont une.',
  },
  {
    type: 'number',
    text: 'Combien d’épisodes compte la série « Columbo » ?',
    rightAnswer: 69,
    margin: 45,
    unit: 'épisodes',
    difficulty: 'hard',
    explanation:
      'Il y en a eu 45 de 1968 à 1978, puis 24 de 1989 à 2003. Chacun est presque un film : il dure plus d’une heure.',
  },
  {
    type: 'number',
    text: 'En quelle année les Simpson ont-ils eu leur propre série ?',
    rightAnswer: 1989,
    margin: 12,
    difficulty: 'hard',
    explanation:
      'Les Simpson sont nés en 1987, dans de petits sketchs d’une émission américaine, le « Tracey Ullman Show ».',
  },
  {
    type: 'choice',
    text: 'Quel acteur jouait le docteur Mark Greene, dans « Urgences » ?',
    choices: ['Anthony Edwards', 'George Clooney', 'Noah Wyle', 'Eriq La Salle'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      'Il l’a joué de 1994 à 2002. George Clooney était le pédiatre Doug Ross, Noah Wyle John Carter, et Eriq La Salle Peter Benton.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : la chienne Lassie était jouée par des femelles.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    otherThemes: ['Animaux', 'Cinéma'],
    difficulty: 'hard',
    explanation:
      'Des mâles jouaient le rôle : en été, ils gardent un plus beau poil que les femelles.',
  },
  {
    type: 'choice',
    text: 'Dans la série « Le Prisonnier », quel objet poursuit ceux qui veulent s’évader ?',
    choices: ['Une statue', 'Un drone', 'Une moto', 'Un ballon géant'],
    rightAnswer: 3,
    otherWordings: [
      'Un ballon',
      'Un ballon blanc',
      'Un gros ballon',
      'Un ballon-sonde',
      'Une balle géante',
      'Une boule',
      'Une boule blanche',
      'Une boule géante',
      'Une grosse boule',
      'Une bulle géante',
      'Une sphère',
      'Une sphère blanche',
      'Un rôdeur',
    ],
    difficulty: 'hard',
    explanation: 'Ce gros ballon blanc s’appelle le Rôdeur, et il étouffe les fuyards.',
  },
  {
    type: 'choice',
    text: 'Quel était le premier titre de la série « Friends » ?',
    choices: ['Roommates', 'Big Apple', 'Insomnia Café', 'Coffee Time'],
    rightAnswer: 2,
    otherWordings: ['Insomnia', 'Insomnie'],
    difficulty: 'hard',
    explanation:
      'Ce titre rappelle le café où les amis se retrouvent. La série s’est aussi appelée « Six of One » et « Friends Like Us ».',
  },
  {
    type: 'choice',
    text: 'Dans « Breaking Bad », avec quoi fabriquait-on la fausse drogue bleue ?',
    choices: ['Du verre pilé', 'Du gros sel', 'Du plastique', 'Du sucre candi'],
    rightAnswer: 3,
    otherWordings: [
      'Du sucre',
      'Des bonbons',
      'Du sucre bleu',
      'Du sucre coloré',
      'Du sucre cristallisé',
    ],
    difficulty: 'medium',
    explanation:
      'Il a l’air de vrais cristaux, et les acteurs pouvaient en manger. Une confiserie d’Albuquerque l’a préparé au début.',
  },
  {
    type: 'choice',
    text: 'Comment s’appelle le chien du lieutenant Columbo ?',
    choices: ['Watson', 'Sherlock', 'Le Chien', 'Colonel'],
    rightAnswer: 2,
    otherWordings: ['Dog', 'Il n’a pas de nom', 'Pas de nom', 'Aucun nom', 'Sans nom'],
    otherThemes: ['Animaux'],
    difficulty: 'medium',
    explanation:
      'Columbo n’a jamais réussi à lui trouver un vrai nom. Ce basset fatigué apparaît dans la série en 1972.',
  },
];
