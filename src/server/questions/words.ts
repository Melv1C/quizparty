import type { ThemeQuestion } from './theme-question';

export const WORDS: ThemeQuestion[] = [
  {
    type: 'text',
    text: 'Quel animal pose-t-on à quelqu’un quand on rate un rendez-vous ?',
    rightAnswer: 'Le lapin',
    variants: [],
    nearMisses: ['Le lièvre', 'Le chat', 'Le canard'],
    otherThemes: ['Animaux'],
    difficulty: 'easy',
    explanation:
      'Au XIXe siècle, « poser un lapin » voulait dire partir sans payer. Vers 1890, c’est devenu : ne pas venir du tout.',
  },
  {
    type: 'choice',
    text: 'Que fait un étudiant belge qui « brosse » un cours ?',
    choices: ['Il le recopie', 'Il le donne', 'Il n’y va pas', 'Il le révise'],
    rightAnswer: 2,
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'En Belgique, « brosser », c’est manquer un cours exprès. Les Français le « sèchent », et les Québécois le « foxent ».',
  },
  {
    type: 'choice',
    text: 'En Belgique, qu’est-ce qu’une « drache » ?',
    choices: ['Une bière forte', 'Une serpillière', 'Une grosse dispute', 'Une forte pluie'],
    rightAnswer: 3,
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'Le mot vient du flamand « draschen », « pleuvoir à verse ». La « drache nationale », c’est celle qui tombe le 21 juillet.',
  },
  {
    type: 'number',
    text: 'Combien font « nonante-sept » moins « septante-neuf » ?',
    rightAnswer: 18,
    margin: 12,
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'C’est 97 moins 79. En France, on dit « quatre-vingt-dix-sept » et « soixante-dix-neuf » : le calcul semble plus dur !',
  },
  {
    type: 'text',
    text: 'Quel animal a-t-on dans la gorge quand on est enroué ?',
    rightAnswer: 'Le chat',
    variants: [],
    nearMisses: ['La grenouille', 'Le crapaud', 'Le chien'],
    otherThemes: ['Animaux'],
    difficulty: 'easy',
    explanation:
      '« Maton » voulait dire « lait caillé », comme un grumeau dans la gorge. On a peut-être joué sur la ressemblance avec « matou ».',
  },
  {
    type: 'choice',
    text: 'En Belgique, à quoi sert une « clenche » ?',
    choices: ['À ouvrir une porte', 'À fermer un sac', 'À essuyer le sol', 'À couper du pain'],
    rightAnswer: 0,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'C’est la poignée de la porte. Au départ, le mot désigne la petite barre du loquet, celle qui la tient fermée.',
  },
  {
    type: 'number',
    text: 'Combien de lettres compte le mot « anticonstitutionnellement » ?',
    rightAnswer: 25,
    margin: 12,
    unit: 'lettres',
    difficulty: 'hard',
    explanation:
      'Le mot s’est construit par morceaux : « anti », 4 lettres, « constitution », 12, « nelle », 5, et « ment », 4.',
  },
  {
    type: 'choice',
    text: 'De quelle langue vient le mot « robot » ?',
    choices: ['Du japonais', 'De l’allemand', 'Du russe', 'Du tchèque'],
    rightAnswer: 3,
    otherThemes: ['Sciences'],
    difficulty: 'hard',
    explanation: 'Une pièce de Karel Čapek l’a lancé en 1920 : « robota » veut dire « corvée ».',
  },
  {
    type: 'text',
    text: 'Comment appelle-t-on un mot qui se lit dans les deux sens, comme « kayak » ?',
    rightAnswer: 'Un palindrome',
    variants: [],
    nearMisses: ['Une anagramme', 'Un pangramme', 'Un homonyme'],
    difficulty: 'medium',
    explanation:
      'En grec, « palindromos » veut dire « qui revient sur ses pas ». « Ressasser » en est un aussi, avec neuf lettres.',
  },
  {
    type: 'choice',
    text: 'Que se passe-t-il quand on « tombe dans les pommes » ?',
    choices: ['On se trompe', 'On s’évanouit', 'On s’endort', 'On s’enrichit'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      '« Se pâmer » veut dire s’évanouir : « tomber dans les pâmes » serait devenu « dans les pommes ». On n’en est pas sûr.',
  },
  {
    type: 'number',
    text: 'Combien de points vaut la lettre K au Scrabble français ?',
    rightAnswer: 10,
    margin: 6,
    unit: 'points',
    difficulty: 'medium',
    explanation:
      'Le K est rare en français : la boîte n’en contient qu’un seul. Le W, le X, le Y et le Z valent autant.',
  },
  {
    type: 'choice',
    text: 'De quelle langue vient le mot « algèbre » ?',
    choices: ['Du latin', 'Du grec', 'De l’arabe', 'Du persan'],
    rightAnswer: 2,
    otherThemes: ['Sciences'],
    difficulty: 'medium',
    explanation:
      '« Al-jabr », la remise en place, est dans le titre d’un livre de calcul écrit à Bagdad par Al-Khwarizmi, vers 820.',
  },
  {
    type: 'text',
    text: 'Quel animal peigne-t-on quand on fait un travail long et inutile ?',
    rightAnswer: 'La girafe',
    variants: [],
    nearMisses: ['Le singe', 'Le lion', 'Le zèbre'],
    otherThemes: ['Animaux'],
    difficulty: 'medium',
    explanation:
      'Elle a le poil très court et un cou interminable : la peigner prendrait des heures, et ne servirait à rien.',
  },
  {
    type: 'choice',
    text: 'Lequel de ces mots est masculin au singulier et féminin au pluriel ?',
    choices: ['Pétale', 'Horloge', 'Tentacule', 'Orgue'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'On dit « un bel orgue », mais « de belles orgues » pour un grand instrument. « Amour » et « délice » changent aussi.',
  },
  {
    type: 'number',
    text: 'En quelle année est sorti le tout premier « Petit Larousse » ?',
    rightAnswer: 1905,
    margin: 50,
    otherThemes: ['Livres et BD'],
    difficulty: 'hard',
    explanation:
      'Pierre Larousse était mort depuis trente ans. C’est Claude Augé qui a dirigé ce dictionnaire en un seul volume.',
  },
  {
    type: 'choice',
    text: 'Dans quelle langue le mot « Gift » veut-il dire « poison » ?',
    choices: ['En allemand', 'En italien', 'En portugais', 'En polonais'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Le mot vient de « geben », « donner » : c’était d’abord une dose que l’on donne. En anglais, « gift » est resté un cadeau.',
  },
  {
    type: 'text',
    text: 'Comment appelle-t-on une phrase dure à dire, comme « un chasseur sachant chasser » ?',
    rightAnswer: 'Un virelangue',
    variants: ['Casse-langue'],
    nearMisses: ['Une contrepèterie', 'Un palindrome', 'Un lapsus'],
    difficulty: 'hard',
    explanation:
      'Il fait « virer » la langue, qui s’emmêle entre « ch » et « s ». Le mot est calqué sur l’anglais « tongue twister ».',
  },
  {
    type: 'choice',
    text: 'D’où vient le mot « boycott » ?',
    choices: ['D’une ville', 'D’un homme', 'D’une marque', 'D’un bateau'],
    rightAnswer: 1,
    otherThemes: ['Histoire'],
    difficulty: 'hard',
    explanation:
      'Charles Boycott gérait des terres en Irlande. En 1880, ses fermiers, trop mal traités, ont refusé de travailler pour lui.',
  },
  {
    type: 'number',
    text: 'À quelle heure cherche-t-on midi quand on se complique la vie ?',
    rightAnswer: 14,
    margin: 4,
    unit: 'heures',
    difficulty: 'easy',
    explanation:
      'Midi, c’est 12 heures : le chercher deux heures plus tard, c’est se fatiguer pour rien. L’expression a plus de 400 ans.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : on peut écrire « ognon » sans « i ».',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Le « i » de « oignon » ne se prononce pas. Depuis les rectifications de 1990, on peut l’enlever : les deux sont corrects.',
  },
  {
    type: 'choice',
    text: 'En Belgique, que fait-on quand on « tire son plan » ?',
    choices: ['On se débrouille', 'On abandonne', 'On s’enfuit', 'On fait la sieste'],
    rightAnswer: 0,
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'C’est trouver une solution soi-même, sans attendre d’aide. Les Flamands disent pareil : « zijn plan trekken ».',
  },
  {
    type: 'text',
    text: 'De quel animal ne faut-il pas vendre la peau avant de l’avoir tué ?',
    rightAnswer: 'L’ours',
    variants: [],
    nearMisses: ['Loup', 'Renard', 'Lion'],
    otherThemes: ['Animaux'],
    difficulty: 'easy',
    explanation:
      'Chez La Fontaine, deux compagnons vendent la peau d’un ours encore vivant. Quand il arrive, ils sont morts de peur.',
  },
  {
    type: 'choice',
    text: 'Au Québec, qu’est-ce qu’un « char » ?',
    choices: ['Un traîneau', 'Un tracteur', 'Une voiture', 'Un vélo'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Un char était déjà une voiture, tirée par des chevaux. L’anglais « car », de la même famille, a sans doute joué aussi.',
  },
  {
    type: 'choice',
    text: 'De quelle langue vient le mot « kermesse » ?',
    choices: ['De l’allemand', 'Du néerlandais', 'Du breton', 'De l’anglais'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      '« Kerk » veut dire « église », et « mis », « messe ». C’était la fête de l’église du village, une fois par an.',
  },
  {
    type: 'number',
    text: 'Combien de chandelles voit-on quand on reçoit un coup sur la tête ?',
    rightAnswer: 36,
    margin: 20,
    unit: 'chandelles',
    difficulty: 'medium',
    explanation:
      '« Trente-six » veut juste dire « beaucoup ». Et un choc à la tête peut vraiment faire voir des points lumineux.',
  },
  {
    type: 'number',
    text: 'Combien de lettres compte l’alphabet russe ?',
    rightAnswer: 33,
    margin: 20,
    unit: 'lettres',
    difficulty: 'medium',
    explanation:
      'L’alphabet russe a 10 voyelles, 21 consonnes et 2 signes sans son à eux : le signe dur et le signe mou.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : le mot « poubelle » vient du nom d’un préfet.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Histoire'],
    difficulty: 'medium',
    explanation:
      'Eugène Poubelle, préfet de la Seine, a obligé les Parisiens, dès 1884, à sortir leurs déchets dans des récipients fermés.',
  },
  {
    type: 'text',
    text: 'Comment s’appelle le signe « & » ?',
    rightAnswer: 'L’esperluette',
    variants: ['Perluète', 'Et commercial', 'Et américain', 'Ampersand'],
    nearMisses: ['Arobase', 'Dièse', 'Astérisque'],
    difficulty: 'hard',
    explanation:
      'Elle se lit « et » : ce sont les lettres « e » et « t », écrites attachées. On la voit dans « Dupont & Fils ».',
  },
  {
    type: 'text',
    text: 'Comment appelle-t-on un texte écrit sans une certaine lettre, comme « La Disparition » ?',
    rightAnswer: 'Un lipogramme',
    variants: [],
    nearMisses: ['Anagramme', 'Palindrome'],
    otherThemes: ['Livres et BD'],
    difficulty: 'hard',
    explanation:
      'En grec, « leipein » veut dire « laisser de côté ». Dans ce roman de 300 pages, Georges Perec n’écrit pas un seul « e ».',
  },
  {
    type: 'choice',
    text: 'Lequel de ces mots ne rime avec aucun autre en français ?',
    choices: ['Suisse', 'Corse', 'Russe', 'Belge'],
    rightAnswer: 3,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Aucun autre mot ne finit en « -elge ». « Suisse » rime avec « cuisse », « Corse » avec « force », et « Russe » avec « puce ».',
  },
  {
    type: 'choice',
    text: 'Quel légume n’a-t-on plus quand on n’a plus un sou ?',
    choices: ['Un navet', 'Un poireau', 'Un radis', 'Un chou'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'En argot, un « radis » était une petite pièce, sans doute parce que ce légume ne valait presque rien.',
  },
  {
    type: 'choice',
    text: 'Comment appelle-t-on souvent un téléphone portable, en Belgique ?',
    choices: ['Un GSM', 'Un Natel', 'Un cellulaire', 'Un mobilo'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'C’est le nom du réseau : « Global System for Mobile ». Les Suisses disent « Natel », et les Québécois « cellulaire ».',
  },
  {
    type: 'choice',
    text: 'De quelle couleur rit-on quand on se force à rire ?',
    choices: ['Noir', 'Jaune', 'Bleu', 'Rouge'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Au Moyen Âge, le jaune était la couleur des menteurs et des traîtres. L’expression vient peut-être de là : ce rire est faux.',
  },
  {
    type: 'choice',
    text: 'Quel animal verse de fausses larmes, d’après l’expression ?',
    choices: ['Le renard', 'L’éléphant', 'Le singe', 'Le crocodile'],
    rightAnswer: 3,
    otherThemes: ['Animaux'],
    difficulty: 'easy',
    explanation:
      'On racontait qu’il pleurait en dévorant ses proies, ou pour les attirer. Ses yeux coulent parfois, mais pas de tristesse.',
  },
  {
    type: 'choice',
    text: 'En Belgique, qu’est-ce qu’un « kot » ?',
    choices: ['Un vieux vélo', 'Une chambre d’étudiant', 'Un petit chien', 'Un casier'],
    rightAnswer: 1,
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'Le mot vient du néerlandais, où « kot » veut dire « cabane » ou « niche ». Un étudiant y vit souvent la semaine.',
  },
  {
    type: 'text',
    text: 'Quel oiseau ne fait pas le printemps à lui tout seul ?',
    rightAnswer: 'L’hirondelle',
    variants: [],
    nearMisses: ['Le coucou', 'Le merle', 'Le rossignol'],
    difficulty: 'easy',
    explanation:
      'Elle revient d’Afrique au printemps, mais une seule ne prouve rien. Aristote l’écrivait déjà, il y a plus de 2 300 ans.',
  },
  {
    type: 'text',
    text: 'Quel mot les Belges emploient-ils pour une serviette de bain ?',
    rightAnswer: 'Un essuie',
    variants: ['Essuie de bain'],
    nearMisses: ['Un torchon', 'Une loque', 'Un drap'],
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'Il sert à s’essuyer, tout simplement. L’essuie de vaisselle, lui, s’appelle un torchon en France.',
  },
  {
    type: 'number',
    text: 'Environ combien de langues parle-t-on dans le monde ?',
    rightAnswer: 7000,
    margin: 4500,
    unit: 'langues',
    difficulty: 'easy',
    explanation:
      'La Papouasie-Nouvelle-Guinée en compte plus de 800 à elle seule. Beaucoup de langues n’ont que quelques milliers de locuteurs.',
  },
  {
    type: 'number',
    text: 'Combien de langues officielles a l’Union européenne ?',
    rightAnswer: 24,
    margin: 15,
    unit: 'langues',
    difficulty: 'easy',
    explanation:
      'C’est moins que les 27 pays, car plusieurs partagent une langue : la Belgique parle celles de ses voisins.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : il existe des mots français avec trois « e » de suite.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      '« Créer » donne « créé » au participe passé. Au féminin, on ajoute un « e » : « créée ». C’est pareil pour « agréée ».',
  },
  {
    type: 'choice',
    text: 'De quelle langue vient le mot « sauna » ?',
    choices: ['Du suédois', 'Du russe', 'Du norvégien', 'Du finnois'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'C’est l’un des rares mots finnois du français. La Finlande a environ un sauna pour deux habitants.',
  },
  {
    type: 'choice',
    text: 'Quel peuple nous a donné les mots « chocolat » et « tomate » ?',
    choices: ['Les Incas', 'Les Apaches', 'Les Vikings', 'Les Aztèques'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'Dans leur langue, le nahuatl, la tomate se disait « tomatl ». Les Espagnols ont rapporté ces aliments avec leur nom.',
  },
  {
    type: 'choice',
    text: 'Lequel de ces groupes de mots est un « oxymore » ?',
    choices: ['Un froid glacial', 'Une pluie fine', 'Un silence assourdissant', 'Un grand géant'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'Un oxymore réunit deux mots contraires : un silence ne fait pas de bruit, et « assourdissant » veut dire « très bruyant ».',
  },
  {
    type: 'choice',
    text: 'Au Québec, qu’est-ce qu’une « tuque » ?',
    choices: ['Une écharpe', 'Une botte', 'Une luge', 'Un bonnet'],
    rightAnswer: 3,
    otherWordings: ['Un bonnet d’hiver', 'Un bonnet de laine', 'Un chapeau', 'Un couvre-chef'],
    difficulty: 'medium',
    explanation:
      'Il est souvent en laine, parfois avec un pompon. Le mot est sans doute un cousin de « toque ».',
  },
  {
    type: 'text',
    text: 'Comment appelle-t-on deux mots faits des mêmes lettres, comme « chien » et « niche » ?',
    rightAnswer: 'Une anagramme',
    variants: [],
    nearMisses: ['Un palindrome', 'Un synonyme', 'Un acronyme'],
    difficulty: 'medium',
    explanation:
      'On change l’ordre des lettres, sans en ajouter ni en enlever. L’écrivain Boris Vian signait ainsi « Bison Ravi ».',
  },
  {
    type: 'text',
    text: 'Comment s’appelle le petit signe sous le C de « ça » ?',
    rightAnswer: 'La cédille',
    variants: [],
    nearMisses: ['Le tilde', 'Le tréma', 'L’apostrophe'],
    difficulty: 'medium',
    explanation:
      'Elle fait dire « s » au lieu de « k ». Son nom veut dire « petit z » en espagnol : on écrivait un z sous le c.',
  },
  {
    type: 'number',
    text: 'Environ combien de mots le « Petit Robert » contient-il ?',
    rightAnswer: 60_000,
    margin: 35_000,
    unit: 'mots',
    difficulty: 'medium',
    explanation:
      'Le « Petit Robert » donne à ces mots environ 300 000 sens : ça en fait cinq par mot, en moyenne.',
  },
  {
    type: 'number',
    text: 'Environ combien de caractères chinois faut-il connaître pour lire un journal ?',
    rightAnswer: 3000,
    margin: 2000,
    unit: 'caractères',
    difficulty: 'medium',
    explanation:
      'Un caractère chinois note une syllabe qui a un sens, pas une simple lettre. Les plus gros dictionnaires en ont plus de 50 000.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : le mot « vasistas » vient d’une phrase allemande.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      '« Was ist das ? » veut dire « qu’est-ce que c’est ? » : on le demandait par la petite fenêtre.',
  },
  {
    type: 'choice',
    text: 'En 1759, quel métier exerçait Étienne de Silhouette, dont le nom est devenu un mot ?',
    choices: ['Ministre', 'Peintre', 'Danseur', 'Tailleur'],
    rightAnswer: 0,
    otherWordings: [
      'Ministre des Finances',
      'Contrôleur des finances',
      'Contrôleur général',
      'Homme politique',
      'Homme d’État',
      'Politicien',
      'Financier',
      'Trésorier',
    ],
    otherThemes: ['Histoire'],
    difficulty: 'hard',
    explanation:
      'Il n’est resté que huit mois aux Finances. Son nom a servi à moquer, dit-on, les portraits bon marché, réduits à une ombre.',
  },
  {
    type: 'choice',
    text: 'De quelle ville viendrait le nom du tissu « denim » ?',
    choices: ['Nîmes', 'Milan', 'Denver', 'Édimbourg'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      'On parlait de « serge de Nîmes », et « de Nîmes » serait devenu « denim ». Le mot « jean », lui, viendrait de Gênes.',
  },
  {
    type: 'choice',
    text: 'Comment appelle-t-on la peur d’être séparé de son téléphone ?',
    choices: ['La phonophobie', 'La technophobie', 'La nomophobie', 'L’agoraphobie'],
    rightAnswer: 2,
    otherWordings: ['No mobile phobie'],
    difficulty: 'hard',
    explanation:
      'Le mot vient de l’anglais « no mobile phobia » : la peur de ne pas avoir son mobile. Une étude l’a lancé en 2008.',
  },
  {
    type: 'choice',
    text: 'Quelle langue d’Europe n’a aucune langue cousine connue ?',
    choices: ['Le hongrois', 'Le basque', 'Le breton', 'Le maltais'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Il était sans doute là avant le latin. Le hongrois est cousin du finnois, le breton du gallois, et le maltais de l’arabe.',
  },
  {
    type: 'text',
    text: 'Quelle langue est née en Afrique du Sud à partir du néerlandais ?',
    rightAnswer: 'L’afrikaans',
    variants: ['Afrikaner'],
    nearMisses: ['Le flamand', 'Le zoulou', 'Le swahili'],
    difficulty: 'hard',
    explanation:
      'Des colons des Pays-Bas se sont installés au Cap dès 1652. Leur langue a changé au contact d’autres peuples.',
  },
  {
    type: 'text',
    text: 'Quel mot allemand désigne la joie de voir les autres échouer ?',
    rightAnswer: 'Schadenfreude',
    variants: ['Shadenfroide'],
    nearMisses: ['Zeitgeist', 'Weltschmerz', 'Leitmotiv'],
    difficulty: 'hard',
    explanation:
      'Le mot colle « Schaden », « dommage », et « Freude », « joie ». Le français n’a pas de mot à lui seul pour le dire.',
  },
  {
    type: 'text',
    text: 'Comment appelle-t-on un jeu de mots qui échange des sons, souvent pour cacher une grossièreté ?',
    rightAnswer: 'Une contrepèterie',
    variants: ['Contrepet'],
    nearMisses: ['Un calembour', 'Un pléonasme', 'Un acrostiche'],
    difficulty: 'hard',
    explanation:
      'On échange deux sons, et « glisser dans la piscine » devient « pisser dans la glycine ». C’est l’une des plus sages !',
  },
  {
    type: 'number',
    text: 'En quelle année est sorti le premier dictionnaire de l’Académie française ?',
    rightAnswer: 1694,
    margin: 100,
    otherThemes: ['Livres et BD'],
    difficulty: 'hard',
    explanation:
      'L’Académie, créée en 1635 par Richelieu, a mis presque soixante ans à finir ce dictionnaire. La neuvième édition date de 2024.',
  },
  {
    type: 'number',
    text: 'Combien de langues officielles a l’Afrique du Sud ?',
    rightAnswer: 12,
    margin: 8,
    unit: 'langues',
    otherThemes: ['Géographie'],
    difficulty: 'hard',
    explanation:
      'Après l’apartheid, le pays en a choisi onze, dont le zoulou et l’anglais. La langue des signes s’y est ajoutée en 2023.',
  },
  {
    type: 'number',
    text: 'Combien de lettres compte la phrase « Portez ce vieux whisky au juge blond qui fume » ?',
    rightAnswer: 37,
    margin: 15,
    unit: 'lettres',
    difficulty: 'hard',
    explanation:
      'Les 26 lettres de l’alphabet y sont toutes, avec seulement 11 en plus. La phrase sert à montrer les polices d’écriture.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : l’espéranto est la langue officielle d’un pays.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'L’espéranto n’a pas de pays. Le médecin Zamenhof l’a inventé en 1887, pour que tous les peuples puissent se comprendre.',
  },
  {
    type: 'choice',
    text: 'En latin, que voulait dire « musculus », qui a donné le mot « muscle » ?',
    choices: ['Petite corde', 'Petit serpent', 'Petite souris', 'Petit bras'],
    rightAnswer: 2,
    otherWordings: ['Souris', 'Souriceau', 'Petit rat', 'Rat', 'Mulot'],
    difficulty: 'hard',
    explanation: 'Un muscle qui roule sous la peau rappelait une souris qui court.',
  },
  {
    type: 'choice',
    text: 'De quoi un alektorophobe a-t-il peur ?',
    choices: ['Des escaliers', 'Des poules', 'De l’électricité', 'De la lecture'],
    rightAnswer: 1,
    otherWordings: [
      'Des coqs',
      'Coq',
      'De la volaille',
      'Volailles',
      'Des gallinacés',
      'Des poussins',
    ],
    otherThemes: ['Animaux'],
    difficulty: 'hard',
    explanation: 'En grec, « alektôr » veut dire « coq », et « phobos », « peur ».',
  },
  {
    type: 'choice',
    text: 'Qu’aime faire une personne « clinophile » ?',
    choices: ['Se soigner', 'Rester au lit', 'Grimper', 'Faire le ménage'],
    rightAnswer: 1,
    otherWordings: [
      'Rester couché',
      'Dormir',
      'Se coucher',
      'Traîner au lit',
      'Être au lit',
      'Rester allongé',
    ],
    difficulty: 'hard',
    explanation:
      'En grec, « klinê » veut dire « lit », et « philos », « ami ». On retrouve ce lit dans le mot « clinique ».',
  },
  {
    type: 'choice',
    text: 'Au Québec, que sont des « gougounes » ?',
    choices: ['Des jumelles', 'Des tongs', 'Des bonbons', 'Des lunettes'],
    rightAnswer: 1,
    otherWordings: ['Des sandales', 'Des claquettes', 'Des sandales de plage'],
    difficulty: 'medium',
    explanation:
      'Ces sandales tiennent par une lanière entre deux orteils. D’ailleurs, « tong » vient de l’anglais « thong », « lanière ».',
  },
  {
    type: 'choice',
    text: 'Que collectionne un « tyrosémiophile » ?',
    choices: [
      'Étiquettes de fromage',
      'Tickets de métro',
      'Boutons de culotte',
      'Bagues de cigare',
    ],
    rightAnswer: 0,
    otherWordings: [
      'Étiquettes',
      'Boîtes de fromage',
      'Étiquettes de camembert',
      'Emballages de fromage',
    ],
    otherThemes: ['Cuisine'],
    difficulty: 'hard',
    explanation:
      'En grec, « turos » veut dire « fromage », « sêmeion », « signe », et « philos », « ami ».',
  },
  {
    type: 'choice',
    text: 'Qu’a de beau une personne « callipyge » ?',
    choices: ['Les pieds', 'Les mains', 'Les fesses', 'La voix'],
    rightAnswer: 2,
    otherWordings: ['Le derrière', 'Le postérieur', 'Le cul', 'Le popotin'],
    difficulty: 'medium',
    explanation:
      'En grec, « kallos » veut dire « beauté », et « pugê », « fesses ». À Naples, une Vénus antique porte ce nom.',
  },
];
