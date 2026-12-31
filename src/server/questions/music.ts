import type { ThemeQuestion } from './theme-question';

export const MUSIC: ThemeQuestion[] = [
  {
    type: 'choice',
    text: 'Quel groupe a chanté « Bohemian Rhapsody » ?',
    choices: ['ABBA', 'Pink Floyd', 'Queen', 'The Beatles'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Freddie Mercury, le chanteur du groupe, l’a écrite. Sortie en 1975, elle mélange ballade, opéra et rock, sans refrain.',
  },
  {
    type: 'text',
    text: 'Quel chanteur belge s’est fait connaître avec « Alors on danse » ?',
    rightAnswer: 'Stromae',
    variants: ['Paul Van Haver'],
    nearMisses: ['Damso', 'Roméo Elvis', 'Jacques Brel'],
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'Paul Van Haver a choisi ce nom de scène : c’est « maestro » en verlan. « Alors on danse » l’a lancé dans toute l’Europe.',
  },
  {
    type: 'choice',
    text: 'Quel compositeur a écrit « Les Quatre Saisons » ?',
    choices: ['Vivaldi', 'Mozart', 'Bach', 'Haendel'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Ses quatre concertos pour violon imitent la nature : des oiseaux au printemps, un orage en été, le froid en hiver.',
  },
  {
    type: 'number',
    text: 'À quel âge Mozart est-il mort ?',
    rightAnswer: 35,
    margin: 25,
    unit: 'ans',
    difficulty: 'medium',
    explanation:
      'Mozart est né en janvier 1756 et mort en décembre 1791, d’une maladie que personne n’a pu identifier avec certitude.',
  },
  {
    type: 'choice',
    text: 'De quel instrument électronique joue-t-on sans le toucher ?',
    choices: ['Le mellotron', 'Le thérémine', 'L’orgue Hammond', 'Les ondes Martenot'],
    rightAnswer: 1,
    otherThemes: ['Insolite'],
    difficulty: 'hard',
    explanation:
      'On bouge les mains près de deux antennes : l’une règle la note, l’autre le volume. Léon Thérémine l’a inventé en 1920.',
  },
  {
    type: 'number',
    text: 'Combien de cordes a une harpe de concert ?',
    rightAnswer: 47,
    margin: 30,
    unit: 'cordes',
    difficulty: 'hard',
    explanation:
      'Il y a sept cordes par octave, sur six octaves et demie environ. Sept pédales servent à jouer les dièses et les bémols.',
  },
  {
    type: 'choice',
    text: 'Quel groupe a chanté « Dancing Queen » ?',
    choices: ['Boney M.', 'Les Bee Gees', 'ABBA', 'Roxette'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Ce groupe suédois l’a sortie en 1976, deux ans après avoir gagné l’Eurovision avec « Waterloo ».',
  },
  {
    type: 'choice',
    text: 'Quel chanteur surnomme-t-on le « roi de la pop » ?',
    choices: ['Michael Jackson', 'Prince', 'Elvis Presley', 'Stevie Wonder'],
    rightAnswer: 0,
    otherThemes: ['Culture pop'],
    difficulty: 'easy',
    explanation:
      'Son album « Thriller », sorti en 1982, est le plus vendu de l’histoire. Elvis Presley, lui, est le roi du rock.',
  },
  {
    type: 'text',
    text: 'Quel chanteur belge a écrit « Ne me quitte pas » ?',
    rightAnswer: 'Jacques Brel',
    variants: ['Brel'],
    nearMisses: ['Georges Brassens', 'Salvatore Adamo', 'Jacques Dutronc'],
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'Brel l’a sortie en 1959. Pour lui, ce n’était pas une chanson d’amour, mais un hymne à la lâcheté.',
  },
  {
    type: 'number',
    text: 'Combien de touches a un piano moderne ?',
    rightAnswer: 88,
    margin: 40,
    unit: 'touches',
    difficulty: 'easy',
    explanation:
      'Il y a 12 touches par octave : sept blanches et cinq noires. Un piano couvre un peu plus de sept octaves.',
  },
  {
    type: 'choice',
    text: 'De quelle ville venaient les Beatles ?',
    choices: ['Londres', 'Manchester', 'Birmingham', 'Liverpool'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'John Lennon, Paul McCartney, George Harrison et Ringo Starr y sont nés. Ils y ont joué près de 300 fois au Cavern Club.',
  },
  {
    type: 'choice',
    text: 'Quel compositeur était presque sourd quand il a écrit sa 9e symphonie ?',
    choices: ['Schubert', 'Beethoven', 'Brahms', 'Wagner'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'À la première, en 1824, il n’entendait pas les applaudissements : une chanteuse l’a tourné vers le public.',
  },
  {
    type: 'number',
    text: 'En quelle année Sandra Kim a-t-elle gagné l’Eurovision pour la Belgique ?',
    rightAnswer: 1986,
    margin: 20,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'C’est la seule victoire de la Belgique. Sandra Kim chantait « J’aime la vie », et elle n’avait que 13 ans.',
  },
  {
    type: 'text',
    text: 'Quel Jamaïcain a chanté « No Woman, No Cry » ?',
    rightAnswer: 'Bob Marley',
    variants: ['Marley'],
    nearMisses: ['Ziggy Marley', 'Peter Tosh', 'Jimmy Cliff'],
    difficulty: 'medium',
    explanation:
      'Ce tube de reggae date de 1974. En Jamaïque, son titre veut dire « non, femme, ne pleure pas ».',
  },
  {
    type: 'choice',
    text: 'Dans quelle ville belge est né Adolphe Sax, l’inventeur du saxophone ?',
    choices: ['Dinant', 'Huy', 'Namur', 'Tournai'],
    rightAnswer: 0,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Sax y est né en 1814, d’un père fabricant d’instruments. Il a breveté le saxophone à Paris, en 1846.',
  },
  {
    type: 'choice',
    text: 'Dans quel opéra chante-t-on « L’amour est un oiseau rebelle » ?',
    choices: ['La Traviata', 'Tosca', 'Aïda', 'Carmen'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'Dans cet opéra de Georges Bizet, créé en 1875, la gitane Carmen chante cet air pour séduire les hommes qui l’entourent.',
  },
  {
    type: 'number',
    text: 'À quelle fréquence, en hertz, vibre le « la » du diapason ?',
    rightAnswer: 440,
    margin: 250,
    unit: 'Hz',
    difficulty: 'hard',
    explanation:
      'Ça fait 440 vibrations par seconde. Avant qu’on choisisse ce nombre, en 1939, le « la » changeait d’un pays à l’autre.',
  },
  {
    type: 'text',
    text: 'Quel guitariste de jazz manouche est né à Liberchies, en Belgique ?',
    rightAnswer: 'Django Reinhardt',
    variants: ['Django', 'Reinhardt'],
    nearMisses: ['Stéphane Grappelli', 'Toots Thielemans'],
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Il y est né en 1910, dans une famille de Manouches de passage. Un incendie lui a abîmé deux doigts, sans l’arrêter.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : le saxophone fait partie de la famille des cuivres.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Le saxophone est en laiton, mais le son vient d’une anche en roseau, comme pour la clarinette : c’est un bois.',
  },
  {
    type: 'choice',
    text: 'Quelle chanteuse a écrit et chanté « La Vie en rose » ?',
    choices: ['Barbara', 'Édith Piaf', 'Dalida', 'Juliette Gréco'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Elle en a écrit les paroles en 1945. Elle s’appelait Édith Gassion : « piaf », « moineau » en argot, était son surnom.',
  },
  {
    type: 'text',
    text: 'Quelle chanteuse belge a chanté « Balance ton quoi » ?',
    rightAnswer: 'Angèle',
    variants: ['Angèle Van Laeken'],
    nearMisses: ['Adèle', 'Axelle Red', 'Lara Fabian'],
    otherThemes: ['Belgique'],
    difficulty: 'easy',
    explanation:
      'Cette chanson de son album « Brol » dénonce le sexisme. Son titre détourne le mot d’ordre « Balance ton porc ».',
  },
  {
    type: 'number',
    text: 'Combien de cordes a une guitare classique ?',
    rightAnswer: 6,
    margin: 4,
    unit: 'cordes',
    difficulty: 'easy',
    explanation:
      'Ce sont mi, la, ré, sol, si et mi, de la plus grave à la plus aiguë. Une guitare basse, elle, n’en a souvent que quatre.',
  },
  {
    type: 'choice',
    text: 'Quel chanteur est né Farrokh Bulsara, à Zanzibar ?',
    choices: ['Freddie Mercury', 'George Michael', 'Elton John', 'David Bowie'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Le chanteur de Queen a changé de nom à Londres. Zanzibar, une île d’Afrique de l’Est, fait aujourd’hui partie de la Tanzanie.',
  },
  {
    type: 'choice',
    text: 'Dans quelle commune belge a lieu le festival Tomorrowland ?',
    choices: ['Werchter', 'Dour', 'Boom', 'Hasselt'],
    rightAnswer: 2,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'Le festival a lieu près d’Anvers depuis 2005, dans un parc aménagé sur d’anciennes carrières d’argile : De Schorre.',
  },
  {
    type: 'text',
    text: 'Quel duo français de musique électronique se cachait sous des casques de robots ?',
    rightAnswer: 'Daft Punk',
    variants: ['Daft'],
    nearMisses: ['Justice', 'Air', 'Kavinsky'],
    difficulty: 'medium',
    explanation:
      'Thomas Bangalter et Guy-Manuel de Homem-Christo voulaient que l’on parle de leur musique, pas de leur visage.',
  },
  {
    type: 'choice',
    text: 'Qui a écrit et chanté « I Will Always Love You » bien avant Whitney Houston ?',
    choices: ['Diana Ross', 'Aretha Franklin', 'Tina Turner', 'Dolly Parton'],
    rightAnswer: 3,
    difficulty: 'hard',
    explanation:
      'Elle l’a sortie en 1974, pour dire adieu à son partenaire de télévision. Whitney Houston l’a reprise en 1992.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : Mozart a composé l’air de « Ah ! vous dirai-je, maman ».',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'C’est une vieille chanson française, sans auteur connu. Mozart en a seulement tiré douze variations pour piano.',
  },
  {
    type: 'number',
    text: 'Combien d’années doit durer un morceau de John Cage, joué sur un orgue allemand ?',
    rightAnswer: 639,
    margin: 500,
    unit: 'ans',
    otherThemes: ['Insolite'],
    difficulty: 'hard',
    explanation:
      'En 2000, Halberstadt avait un orgue depuis 639 ans : d’où cette durée. Le titre veut dire « Aussi lent que possible ».',
  },
  {
    type: 'text',
    text: 'Quel chanteur d’Ostende à la voix rauque a chanté « Les Yeux de ma mère » ?',
    rightAnswer: 'Arno',
    variants: ['Arno Hintjens'],
    nearMisses: ['Adamo', 'Stromae', 'Plastic Bertrand'],
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Avant sa carrière solo, il chantait dans le groupe TC Matic. Cette ballade de 1995 est l’une de ses chansons les plus connues.',
  },
  {
    type: 'choice',
    text: 'Quel instrument joue-t-on avec un archet ?',
    choices: ['La trompette', 'L’accordéon', 'Le violon', 'Le hautbois'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Les crins de l’archet frottent les cordes et les font vibrer. Dans la trompette et le hautbois, on souffle.',
  },
  {
    type: 'choice',
    text: 'Quel groupe a chanté « Satisfaction » ?',
    choices: ['The Rolling Stones', 'The Who', 'The Beatles', 'The Doors'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Mick Jagger et Keith Richards l’ont écrite en 1965. Richards en a trouvé la mélodie en dormant.',
  },
  {
    type: 'text',
    text: 'Quelle chanteuse québécoise chante « My Heart Will Go On », dans « Titanic » ?',
    rightAnswer: 'Céline Dion',
    variants: ['Dion'],
    nearMisses: ['Lara Fabian', 'Mariah Carey', 'Garou'],
    otherThemes: ['Cinéma'],
    difficulty: 'easy',
    explanation:
      'James Horner a composé cette chanson pour le film, en 1997. C’est le plus grand tube de Céline Dion.',
  },
  {
    type: 'text',
    text: 'Quel chanteur américain surnomme-t-on « le King » ?',
    rightAnswer: 'Elvis Presley',
    variants: ['Elvis', 'Presley'],
    nearMisses: ['Johnny Cash', 'Michael Jackson', 'Chuck Berry'],
    difficulty: 'easy',
    explanation:
      'Dans les années 1950, il a fait connaître le rock dans le monde entier. « King » veut dire « roi » en anglais.',
  },
  {
    type: 'number',
    text: 'Environ combien de musiciens jouent dans un grand orchestre symphonique ?',
    rightAnswer: 100,
    margin: 70,
    unit: 'musiciens',
    difficulty: 'easy',
    explanation:
      'Les cordes en font plus de la moitié : un violon joue bien moins fort qu’une trompette, alors il en faut beaucoup.',
  },
  {
    type: 'number',
    text: 'À quel âge Jimi Hendrix, Janis Joplin et Amy Winehouse sont-ils morts ?',
    rightAnswer: 27,
    margin: 15,
    unit: 'ans',
    difficulty: 'easy',
    explanation: 'On parle du « club des 27 » : Jim Morrison en fait partie aussi.',
  },
  {
    type: 'choice',
    text: 'Quel chanteur anglais surnomme-t-on « Rocket Man », comme sa chanson ?',
    choices: ['George Michael', 'Elton John', 'Phil Collins', 'Robbie Williams'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Cette chanson de 1972 parle d’un astronaute loin des siens. « Rocketman » est aussi le titre du film sur la vie d’Elton John.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : Beyoncé a chanté dans un groupe avant sa carrière solo.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation: 'Le groupe s’appelait Destiny’s Child, et chantait « Survivor ».',
  },
  {
    type: 'choice',
    text: 'Quel instrument à vent symbolise l’Écosse ?',
    choices: ['Le cor', 'La flûte de Pan', 'La cornemuse', 'L’harmonica'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Elle accompagnait les clans écossais à la guerre. Le joueur gonfle un sac, et l’air du sac fait sonner les tuyaux.',
  },
  {
    type: 'choice',
    text: 'Quel DJ français a créé « Titanium », chanté par Sia ?',
    choices: ['Bob Sinclar', 'Martin Solveig', 'David Guetta', 'Kungs'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Ce tube est sorti en 2011. Sia n’avait enregistré qu’un essai pour une autre chanteuse : Guetta a gardé sa voix.',
  },
  {
    type: 'choice',
    text: 'Qui a composé l’opéra « La Flûte enchantée » ?',
    choices: ['Verdi', 'Rossini', 'Wagner', 'Mozart'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'Il l’a créée à Vienne en 1791, deux mois avant sa mort. Le prince Tamino y reçoit une flûte magique qui le protège.',
  },
  {
    type: 'choice',
    text: 'Quelle chanteuse belge a chanté « Banana Split » ?',
    choices: ['Axelle Red', 'Maurane', 'Lio', 'Viktor Lazlo'],
    rightAnswer: 2,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'Née au Portugal, elle a grandi en Belgique. Elle était encore adolescente à la sortie de ce tube, en 1979.',
  },
  {
    type: 'choice',
    text: 'De quel pays vient le groupe U2 ?',
    choices: ['L’Écosse', 'L’Irlande', 'L’Australie', 'Le Canada'],
    rightAnswer: 1,
    difficulty: 'medium',
    explanation:
      'Les quatre musiciens se sont connus dans une école de Dublin, en 1976. Bono est le chanteur, et The Edge le guitariste.',
  },
  {
    type: 'choice',
    text: 'De quel instrument jouait Miles Davis ?',
    choices: ['Le saxophone', 'Le piano', 'La contrebasse', 'La trompette'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'Sur l’album « Kind of Blue », en 1959, il est à la trompette, John Coltrane au saxophone et Bill Evans au piano.',
  },
  {
    type: 'text',
    text: 'Quel compositeur a écrit la valse « Le Beau Danube bleu » ?',
    rightAnswer: 'Johann Strauss',
    variants: ['Strauss', 'Johann Strauss fils', 'Strauss fils', 'Strauss II'],
    nearMisses: ['Frédéric Chopin', 'Franz Schubert', 'Johannes Brahms'],
    difficulty: 'medium',
    explanation:
      'Cet Autrichien, surnommé « le roi de la valse », l’a écrite vers 1866. Le Danube coule à Vienne, sa ville.',
  },
  {
    type: 'text',
    text: 'Quel chanteur a créé le personnage de Ziggy Stardust ?',
    rightAnswer: 'David Bowie',
    variants: ['Bowie'],
    nearMisses: ['Mick Jagger', 'Lou Reed', 'Iggy Pop'],
    difficulty: 'medium',
    explanation:
      'En 1972, il se déguise en Ziggy, une star du rock venue de l’espace, aux cheveux rouges. Il l’abandonne un an plus tard.',
  },
  {
    type: 'text',
    text: 'Quel rappeur tient le premier rôle du film « 8 Mile » ?',
    rightAnswer: 'Eminem',
    variants: ['Marshall Mathers', 'Slim Shady'],
    nearMisses: ['50 Cent', 'Jay-Z', 'Dr. Dre'],
    otherThemes: ['Cinéma'],
    difficulty: 'medium',
    explanation:
      '8 Mile est une route de Detroit, sa ville. Le film s’inspire de sa jeunesse, et sa chanson « Lose Yourself » a eu un Oscar.',
  },
  {
    type: 'number',
    text: 'En quelle année a eu lieu le festival de Woodstock ?',
    rightAnswer: 1969,
    margin: 15,
    difficulty: 'medium',
    explanation:
      'C’était en août, moins d’un mois après les premiers pas sur la Lune. Plus de 400 000 personnes sont venues dans un champ.',
  },
  {
    type: 'number',
    text: 'Environ combien de kilos pèse un grand piano à queue de concert ?',
    rightAnswer: 500,
    margin: 300,
    unit: 'kilos',
    difficulty: 'medium',
    explanation:
      'Plus de 200 cordes tirent sur le cadre avec une force d’une vingtaine de tonnes. Il est donc en fonte, solide mais lourde.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : Jimi Hendrix jouait sur une guitare de droitier retournée.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Hendrix était gaucher. Il remontait les cordes dans l’autre sens, pour garder la plus grave en haut.',
  },
  {
    type: 'choice',
    text: 'Quel compositeur né à Liège a écrit un célèbre « Panis angelicus » ?',
    choices: ['André Grétry', 'César Franck', 'Eugène Ysaÿe', 'Henri Pousseur'],
    rightAnswer: 1,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Né en 1822, il a fait carrière à Paris, comme organiste. « Panis angelicus » veut dire « pain des anges » en latin.',
  },
  {
    type: 'choice',
    text: 'De quel violoniste disait-on qu’il avait vendu son âme au diable ?',
    choices: ['Paganini', 'Corelli', 'Sarasate', 'Vivaldi'],
    rightAnswer: 0,
    otherThemes: ['Mythes et légendes'],
    difficulty: 'hard',
    explanation:
      'Il jouait si vite et si bien que cela semblait impossible. Son visage maigre et ses très longs doigts aidaient la légende.',
  },
  {
    type: 'choice',
    text: 'De quel instrument jouait le Bruxellois Toots Thielemans ?',
    choices: ['L’accordéon', 'Le trombone', 'L’harmonica', 'La clarinette'],
    rightAnswer: 2,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Toots a donné à ce petit instrument une vraie place dans le jazz. On l’entend au générique de fin de « Sesame Street ».',
  },
  {
    type: 'text',
    text: 'Quelle cantatrice d’origine grecque surnommait-on « la Divina » ?',
    rightAnswer: 'Maria Callas',
    variants: ['Callas', 'La Callas'],
    nearMisses: ['Montserrat Caballé', 'Nana Mouskouri', 'Cecilia Bartoli'],
    difficulty: 'hard',
    explanation:
      '« Divina » veut dire « divine » en italien. Née à New York de parents grecs, elle a triomphé à la Scala de Milan.',
  },
  {
    type: 'text',
    text: 'Quel compositeur russe a écrit « Le Sacre du printemps » ?',
    rightAnswer: 'Igor Stravinsky',
    variants: ['Stravinsky', 'Stravinski'],
    nearMisses: ['Tchaïkovski', 'Rachmaninov', 'Prokofiev'],
    difficulty: 'hard',
    explanation:
      'Il a écrit ce ballet pour les Ballets russes, à Paris. À la première, en 1913, une partie du public a hurlé d’indignation.',
  },
  {
    type: 'text',
    text: 'Quelle chanteuse du Cap-Vert surnommait-on « la diva aux pieds nus » ?',
    rightAnswer: 'Cesária Évora',
    variants: ['Évora', 'Cesária'],
    nearMisses: ['Miriam Makeba', 'Amália Rodrigues', 'Angélique Kidjo'],
    difficulty: 'hard',
    explanation:
      'Elle chantait souvent pieds nus sur scène. Sa musique, la morna, est un chant lent et nostalgique du Cap-Vert.',
  },
  {
    type: 'number',
    text: 'Combien de symphonies numérotées Joseph Haydn a-t-il écrites ?',
    rightAnswer: 104,
    margin: 60,
    unit: 'symphonies',
    difficulty: 'hard',
    explanation:
      'Haydn a travaillé près de 30 ans pour les princes Esterházy, avec un orchestre à lui : de quoi en écrire beaucoup.',
  },
  {
    type: 'number',
    text: 'Environ combien d’heures durent les quatre opéras de « L’Anneau du Nibelung », de Wagner ?',
    rightAnswer: 15,
    margin: 10,
    unit: 'heures',
    difficulty: 'hard',
    explanation:
      'On les joue en quatre soirs. « L’Or du Rhin » dure environ 2 h 30, et les trois autres, 4 heures chacun ou un peu plus.',
  },
  {
    type: 'number',
    text: 'Combien de cordes a en général une kora, la harpe d’Afrique de l’Ouest ?',
    rightAnswer: 21,
    margin: 14,
    unit: 'cordes',
    difficulty: 'hard',
    explanation:
      'En général, la main gauche en a 11 et la main droite 10. Le joueur les pince avec ses pouces et ses index.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : la mélodie de « My Way » vient d’une chanson française.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    difficulty: 'hard',
    explanation:
      'C’est « Comme d’habitude », de Claude François. Paul Anka en a écrit le texte anglais.',
  },
  {
    type: 'choice',
    text: 'À quel animal de compagnie Mozart a-t-il offert un enterrement, en 1787 ?',
    choices: ['Un chat', 'Un écureuil', 'Un canari', 'Un étourneau'],
    rightAnswer: 3,
    otherWordings: ['Un sansonnet', 'Un étourneau sansonnet', 'Un oiseau'],
    otherThemes: ['Animaux'],
    difficulty: 'hard',
    explanation:
      'Il savait siffler un air d’un concerto de Mozart, qui l’a gardé trois ans et lui a même écrit un poème d’adieu.',
  },
  {
    type: 'choice',
    text: 'En 1687, avec quoi le compositeur Lully s’est-il blessé à mort en dirigeant ?',
    choices: ['Un bâton', 'Un archet', 'Un chandelier', 'Une épée'],
    rightAnswer: 0,
    otherWordings: [
      'Un long bâton',
      'Une canne',
      'Un bâton de direction',
      'Son bâton',
      'Une baguette',
    ],
    otherThemes: ['Histoire'],
    difficulty: 'medium',
    explanation:
      'On battait alors la mesure en tapant par terre avec un grand bâton. Lully s’est frappé le pied, et la gangrène l’a tué.',
  },
  {
    type: 'choice',
    text: 'Par contrat, que devait-on retirer des loges du groupe Van Halen ?',
    choices: ['Les miroirs', 'Les chaises rouges', 'Les M&M’s marron', 'Les fleurs'],
    rightAnswer: 2,
    otherWordings: [
      'Les M&M’s',
      'Les bonbons marron',
      'Des bonbons',
      'Des chocolats',
      'Les chocolats marron',
    ],
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'C’était un piège : s’il en restait, le groupe savait qu’on avait mal lu le contrat.',
  },
  {
    type: 'choice',
    text: 'Quelle bataille passionne Phil Collins, au point d’en collectionner les objets ?',
    choices: ['Gettysburg', 'Hastings', 'Fort Alamo', 'Trafalgar'],
    rightAnswer: 2,
    otherWordings: [
      'Alamo',
      'La bataille d’Alamo',
      'Le siège d’Alamo',
      'La bataille de Fort Alamo',
    ],
    otherThemes: ['Histoire'],
    difficulty: 'hard',
    explanation:
      'Enfant, il adorait Davy Crockett à la télévision. Le vrai est mort dans cette bataille, au Texas, en 1836.',
  },
  {
    type: 'choice',
    text: 'Quel appareil ménager joue dans une ouverture de Malcolm Arnold, en 1956 ?',
    choices: ['Un mixeur', 'Un aspirateur', 'Un grille-pain', 'Un lave-linge'],
    rightAnswer: 1,
    otherWordings: ['Une cireuse', 'Une cireuse à parquet'],
    otherThemes: ['Insolite'],
    difficulty: 'medium',
    explanation:
      'C’est une parodie : trois aspirateurs et une cireuse jouent avec l’orchestre, avant d’être abattus au fusil !',
  },
  {
    type: 'choice',
    text: 'Dans quoi jouent les musiciens d’un quatuor à cordes de Stockhausen ?',
    choices: ['Des baignoires', 'Des ascenseurs', 'Des arbres', 'Des hélicoptères'],
    rightAnswer: 3,
    otherWordings: [
      'Des hélicos',
      'En hélicoptère',
      'Dans des hélicoptères',
      'Le ciel',
      'Les airs',
    ],
    otherThemes: ['Insolite'],
    difficulty: 'hard',
    explanation:
      'Chacun des quatre musiciens joue dans le sien, en plein vol. Le bruit des pales fait partie de la musique.',
  },
];
