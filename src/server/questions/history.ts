import type { ThemeQuestion } from './theme-question';

export const HISTORY: ThemeQuestion[] = [
  {
    type: 'choice',
    text: 'Quel paquebot a coulé en avril 1912, après avoir heurté un iceberg ?',
    choices: ['Le Titanic', 'Le Lusitania', 'Le Britannic', 'L’Olympic'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Il faisait son tout premier voyage, de Southampton à New York. Le Lusitania, lui, a été torpillé en 1915.',
  },
  {
    type: 'text',
    text: 'Quel chef gaulois Jules César a-t-il vaincu à Alésia ?',
    rightAnswer: 'Vercingétorix',
    variants: [],
    nearMisses: ['Ambiorix', 'Astérix', 'Clovis'],
    difficulty: 'easy',
    explanation:
      'Il avait uni une grande partie des peuples gaulois contre Rome. Encerclé et affamé, il s’est rendu en 52 avant J.-C.',
  },
  {
    type: 'choice',
    text: 'Quel peuple a construit le Machu Picchu ?',
    choices: ['Les Mayas', 'Les Incas', 'Les Aztèques', 'Les Olmèques'],
    rightAnswer: 1,
    otherThemes: ['Art et monuments'],
    difficulty: 'medium',
    explanation:
      'Ils l’ont bâti au XVe siècle, dans les Andes du Pérou. Mayas, Aztèques et Olmèques vivaient bien plus au nord.',
  },
  {
    type: 'number',
    text: 'En quelle année Napoléon est-il mort, sur l’île de Sainte-Hélène ?',
    rightAnswer: 1821,
    margin: 40,
    difficulty: 'medium',
    explanation:
      'Vaincu à Waterloo en 1815, Napoléon était prisonnier des Britanniques sur cette île. Il y est mort à 51 ans.',
  },
  {
    type: 'choice',
    text: 'En 1896, qui a perdu contre les Britanniques une guerre de moins d’une heure ?',
    choices: ['L’Éthiopie', 'Madagascar', 'Le Bénin', 'Zanzibar'],
    rightAnswer: 3,
    otherThemes: ['Insolite'],
    difficulty: 'hard',
    explanation:
      'Le nouveau sultan ne plaisait pas aux Britanniques : leurs navires ont bombardé son palais pendant une quarantaine de minutes.',
  },
  {
    type: 'text',
    text: 'Dans quelle ville l’archiduc François-Ferdinand a-t-il été assassiné en 1914 ?',
    rightAnswer: 'Sarajevo',
    variants: [],
    nearMisses: ['Vienne', 'Belgrade', 'Zagreb'],
    difficulty: 'hard',
    explanation:
      'Le 28 juin, un Serbe de Bosnie, Gavrilo Princip, y a tiré sur l’héritier d’Autriche. La Première Guerre mondiale a suivi.',
  },
  {
    type: 'choice',
    text: 'Quel roi de France a été guillotiné ?',
    choices: ['Louis XIV', 'Louis XVI', 'Louis XVIII', 'Charles X'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'La Révolution l’a jugé pour trahison, et exécuté le 21 janvier 1793. Louis XVIII et Charles X étaient ses petits frères.',
  },
  {
    type: 'choice',
    text: 'Quel mur est tombé le 9 novembre 1989 ?',
    choices: ['Le mur d’Hadrien', 'La muraille de Chine', 'Le mur de Berlin', 'Le mur des Fédérés'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'Il coupait la ville en deux depuis 1961. Ce soir-là, l’Allemagne de l’Est a annoncé que ses habitants pouvaient passer.',
  },
  {
    type: 'text',
    text: 'Quel navigateur a atteint l’Amérique en 1492 ?',
    rightAnswer: 'Christophe Colomb',
    variants: ['Colomb', 'Christopher Columbus', 'Cristobal Colon'],
    nearMisses: ['Magellan', 'Amerigo Vespucci', 'Vasco de Gama'],
    difficulty: 'easy',
    explanation:
      'Il cherchait une route vers l’Asie par l’ouest, pour le compte de l’Espagne. L’Amérique se trouvait sur le chemin.',
  },
  {
    type: 'number',
    text: 'En quelle année la Bastille a-t-elle été prise ?',
    rightAnswer: 1789,
    margin: 30,
    difficulty: 'easy',
    explanation:
      'Le 14 juillet, des Parisiens cherchaient de la poudre dans cette prison royale. C’est le début de la Révolution française.',
  },
  {
    type: 'choice',
    text: 'Dans quelle ville Jeanne d’Arc a-t-elle été brûlée ?',
    choices: ['Rouen', 'Orléans', 'Reims', 'Paris'],
    rightAnswer: 0,
    difficulty: 'medium',
    explanation:
      'Les Anglais tenaient la ville, et c’est là qu’ils l’ont fait juger pour hérésie. Jeanne d’Arc avait environ 19 ans.',
  },
  {
    type: 'choice',
    text: 'Quelle ville a été ensevelie par le Vésuve en l’an 79 ?',
    choices: ['Carthage', 'Syracuse', 'Ostie', 'Pompéi'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'Cette ville romaine était à une dizaine de km du volcan. Des mètres de cendres et de pierres l’ont recouverte, et conservée.',
  },
  {
    type: 'number',
    text: 'Combien d’années la guerre de Cent Ans a-t-elle duré ?',
    rightAnswer: 116,
    margin: 30,
    unit: 'ans',
    difficulty: 'medium',
    explanation:
      'La France et l’Angleterre se sont battues de 1337 à 1453, avec de longues trêves. « Cent Ans » est un chiffre rond.',
  },
  {
    type: 'text',
    text: 'Quelle reine d’Égypte a eu un fils avec Jules César ?',
    rightAnswer: 'Cléopâtre',
    variants: ['Cléopâtre VII'],
    nearMisses: ['Néfertiti', 'Hatchepsout'],
    difficulty: 'medium',
    explanation:
      'Elle s’était alliée à César pour garder son trône. Leur fils, surnommé Césarion, est né en 47 avant J.-C.',
  },
  {
    type: 'choice',
    text: 'Qui a terminé le premier tour du monde, après la mort de Magellan ?',
    choices: ['Cabral', 'Vespucci', 'Elcano', 'Cortés'],
    rightAnswer: 2,
    difficulty: 'hard',
    explanation:
      'Magellan est mort aux Philippines en 1521. Ce marin basque a ramené le dernier navire en Espagne un an plus tard.',
  },
  {
    type: 'choice',
    text: 'Quel pays d’Europe a été le premier à donner le droit de vote aux femmes, en 1906 ?',
    choices: ['La Suède', 'La Finlande', 'La Norvège', 'La Suisse'],
    rightAnswer: 1,
    difficulty: 'hard',
    explanation:
      'Elle faisait pourtant encore partie de l’Empire russe. La Norvège a suivi en 1913, et la Suisse seulement en 1971.',
  },
  {
    type: 'number',
    text: 'En quelle année le dernier empereur romain d’Occident a-t-il été renversé ?',
    rightAnswer: 476,
    margin: 150,
    difficulty: 'hard',
    explanation:
      'Le chef germain Odoacre a chassé le jeune Romulus Augustule. L’empire d’Orient, lui, a tenu jusqu’en 1453.',
  },
  {
    type: 'text',
    text: 'Quel explorateur norvégien a atteint le pôle Sud le premier ?',
    rightAnswer: 'Roald Amundsen',
    variants: ['Amundsen'],
    nearMisses: ['Robert Scott', 'Ernest Shackleton', 'Fridtjof Nansen'],
    difficulty: 'hard',
    explanation: 'Il a devancé d’un mois l’équipe de Scott, qui est morte sur le chemin du retour.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : les Vikings portaient des casques à cornes.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Les casques retrouvés n’ont pas de cornes. Cette image vient surtout des costumes d’opéra du XIXe siècle.',
  },
  {
    type: 'choice',
    text: 'Quel roi de France surnomme-t-on « le Roi-Soleil » ?',
    choices: ['Louis XIV', 'Louis XV', 'Henri IV', 'François Ier'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Il avait pris le Soleil pour emblème. À 14 ans, il avait même dansé en costume de Soleil dans un ballet de la cour.',
  },
  {
    type: 'text',
    text: 'Quel président américain a été assassiné à Dallas, en 1963 ?',
    rightAnswer: 'John F. Kennedy',
    variants: ['Kennedy', 'JFK', 'JF Kennedy', 'John Fitzgerald Kennedy'],
    nearMisses: ['Robert Kennedy', 'Abraham Lincoln'],
    difficulty: 'easy',
    explanation:
      'Il traversait la ville en voiture décapotée quand on lui a tiré dessus. Lee Harvey Oswald a été arrêté le jour même.',
  },
  {
    type: 'choice',
    text: 'Quel pharaon a-t-on retrouvé en 1922, dans un tombeau presque intact ?',
    choices: ['Ramsès II', 'Khéops', 'Toutânkhamon', 'Akhenaton'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'L’Anglais Howard Carter a trouvé sa tombe dans la Vallée des Rois. La plupart des autres étaient pillées depuis longtemps.',
  },
  {
    type: 'number',
    text: 'Combien d’épouses le roi d’Angleterre Henri VIII a-t-il eues ?',
    rightAnswer: 6,
    margin: 5,
    unit: 'épouses',
    difficulty: 'easy',
    explanation:
      'Henri VIII a répudié deux épouses et fait décapiter deux autres. Une est morte après un accouchement, la dernière lui a survécu.',
  },
  {
    type: 'choice',
    text: 'Que les Flamands ont-ils ramassé après leur victoire à Courtrai, en 1302 ?',
    choices: ['Des casques', 'Des éperons', 'Des couronnes', 'Des épées'],
    rightAnswer: 1,
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'Les chevaliers français en portaient, et beaucoup sont morts ce jour-là. D’où le nom de « bataille des Éperons d’or ».',
  },
  {
    type: 'text',
    text: 'Quelle base navale d’Hawaï le Japon a-t-il attaquée en décembre 1941 ?',
    rightAnswer: 'Pearl Harbor',
    variants: [],
    nearMisses: ['Midway', 'Guam'],
    difficulty: 'medium',
    explanation:
      'Le Japon voulait détruire la flotte américaine du Pacifique. Dès le lendemain, les États-Unis sont entrés en guerre.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : au Moyen Âge, les savants d’Europe croyaient que la Terre était plate.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    otherThemes: ['Sciences'],
    difficulty: 'medium',
    explanation:
      'Les savants la savaient ronde, comme les Grecs. Ératosthène avait même calculé son tour au IIIe siècle avant J.-C.',
  },
  {
    type: 'choice',
    text: 'Quelle guerre a éclaté après que l’on a jeté trois hommes par une fenêtre, à Prague ?',
    choices: [
      'La guerre de Crimée',
      'La guerre de Sept Ans',
      'La guerre de Cent Ans',
      'La guerre de Trente Ans',
    ],
    rightAnswer: 3,
    otherThemes: ['Insolite'],
    difficulty: 'hard',
    explanation:
      'En 1618, des protestants ont défenestré des hommes de l’empereur, un catholique. La guerre qui a suivi a duré jusqu’en 1648.',
  },
  {
    type: 'number',
    text: 'Environ combien de mètres de long mesure la tapisserie de Bayeux ?',
    rightAnswer: 68,
    margin: 55,
    unit: 'm',
    otherThemes: ['Art et monuments'],
    difficulty: 'hard',
    explanation:
      'Comme une BD géante, la broderie raconte, scène après scène, la conquête de l’Angleterre par Guillaume de Normandie, en 1066.',
  },
  {
    type: 'text',
    text: 'Quel chef des Éburons a écrasé une légion de Jules César, en 54 avant J.-C. ?',
    rightAnswer: 'Ambiorix',
    variants: [],
    nearMisses: ['Vercingétorix', 'Boduognat'],
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Il a promis aux Romains de les laisser partir, puis les a attaqués dans un vallon. Sa statue se trouve à Tongres.',
  },
  {
    type: 'choice',
    text: 'Dans quel pays sont nés les Jeux olympiques ?',
    choices: ['L’Italie', 'La Grèce', 'L’Égypte', 'La Turquie'],
    rightAnswer: 1,
    otherThemes: ['Sport'],
    difficulty: 'easy',
    explanation:
      'On y honorait Zeus à Olympie, tous les quatre ans, depuis 776 avant J.-C. selon la tradition. D’où le nom de ces Jeux.',
  },
  {
    type: 'choice',
    text: 'Avec quels animaux Hannibal a-t-il traversé les Alpes ?',
    choices: ['Des lions', 'Des chameaux', 'Des ours', 'Des éléphants'],
    rightAnswer: 3,
    otherThemes: ['Animaux'],
    difficulty: 'easy',
    explanation:
      'Hannibal en avait 37, pour effrayer l’armée romaine. Presque tous sont morts dès le premier hiver en Italie.',
  },
  {
    type: 'text',
    text: 'Quel président d’Afrique du Sud a passé 27 ans en prison ?',
    rightAnswer: 'Nelson Mandela',
    variants: ['Mandela'],
    nearMisses: ['Desmond Tutu', 'Steve Biko', 'Frederik de Klerk'],
    difficulty: 'easy',
    explanation:
      'Il combattait l’apartheid, qui privait les Noirs de leurs droits. Libéré en 1990, il a été élu président en 1994.',
  },
  {
    type: 'number',
    text: 'À quel âge Anne Frank a-t-elle commencé à écrire son journal ?',
    rightAnswer: 13,
    margin: 8,
    unit: 'ans',
    otherThemes: ['Livres et BD'],
    difficulty: 'easy',
    explanation:
      'Anne Frank a reçu ce cahier pour ses 13 ans, en juin 1942. Un mois plus tard, sa famille se cachait à Amsterdam.',
  },
  {
    type: 'choice',
    text: 'Comment appelait-on les soldats français de la Première Guerre mondiale ?',
    choices: ['Les grognards', 'Les zouaves', 'Les poilus', 'Les dragons'],
    rightAnswer: 2,
    difficulty: 'easy',
    explanation:
      'En argot, « poilu » voulait déjà dire « courageux ». Les grognards, eux, étaient les vieux soldats de Napoléon.',
  },
  {
    type: 'text',
    text: 'Quel dictateur italien se faisait appeler « le Duce » ?',
    rightAnswer: 'Benito Mussolini',
    variants: ['Mussolini'],
    nearMisses: ['Francisco Franco', 'Adolf Hitler', 'Silvio Berlusconi'],
    difficulty: 'easy',
    explanation:
      '« Duce » veut dire « chef » ou « guide » en italien. Il a dirigé l’Italie fasciste de 1922 à 1943.',
  },
  {
    type: 'choice',
    text: 'Quel chef a fondé l’Empire mongol ?',
    choices: ['Gengis Khan', 'Attila', 'Tamerlan', 'Kubilai Khan'],
    rightAnswer: 0,
    difficulty: 'easy',
    explanation:
      'Né Temüjin, il a uni les tribus mongoles, et reçu ce titre en 1206. Kubilai Khan, lui, était son petit-fils.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : Napoléon était très petit pour son époque.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 1,
    difficulty: 'easy',
    explanation:
      'Napoléon mesurait environ 1,68 mètre, plutôt plus que la moyenne des Français d’alors.',
  },
  {
    type: 'number',
    text: 'À quel âge environ Alexandre le Grand est-il mort ?',
    rightAnswer: 32,
    margin: 15,
    unit: 'ans',
    difficulty: 'easy',
    explanation:
      'Roi à 20 ans, Alexandre avait conquis un empire jusqu’à l’Inde. Une fièvre l’a emporté à Babylone, en 323 avant J.-C.',
  },
  {
    type: 'text',
    text: 'Qui a été le premier homme dans l’espace ?',
    rightAnswer: 'Youri Gagarine',
    variants: ['Gagarine'],
    nearMisses: ['Neil Armstrong', 'Buzz Aldrin', 'Alexeï Leonov'],
    otherThemes: ['Sciences'],
    difficulty: 'easy',
    explanation:
      'Le 12 avril 1961, ce Soviétique a fait le tour de la Terre en 108 minutes. Armstrong, lui, a marché sur la Lune en 1969.',
  },
  {
    type: 'choice',
    text: 'Lequel de ces noms n’était pas une plage du Débarquement de 1944 ?',
    choices: ['Utah', 'Omaha', 'Dakota', 'Juno'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'Utah et Omaha étaient des plages américaines, et Juno une plage canadienne. Les deux autres s’appelaient Gold et Sword.',
  },
  {
    type: 'choice',
    text: 'Quel empire Soliman le Magnifique dirigeait-il ?',
    choices: ['Perse', 'Moghol', 'Byzantin', 'Ottoman'],
    rightAnswer: 3,
    difficulty: 'medium',
    explanation:
      'Au XVIe siècle, ce sultan régnait de la Hongrie à l’Égypte, depuis Istanbul, prise aux Byzantins en 1453.',
  },
  {
    type: 'text',
    text: 'Quel mystique russe avait toute la confiance de la dernière tsarine ?',
    rightAnswer: 'Raspoutine',
    variants: ['Grigori Raspoutine'],
    nearMisses: ['Lénine', 'Ivan le Terrible', 'Trotski'],
    difficulty: 'medium',
    explanation:
      'Il semblait soulager Alexis, le fils hémophile de la tsarine. Des nobles, inquiets de son influence, l’ont tué en 1916.',
  },
  {
    type: 'number',
    text: 'Combien de coups de poignard Jules César a-t-il reçus ?',
    rightAnswer: 23,
    margin: 15,
    unit: 'coups',
    difficulty: 'medium',
    explanation:
      'Des dizaines de sénateurs avaient comploté contre César. Selon le médecin qui a examiné le corps, un seul coup était mortel.',
  },
  {
    type: 'choice',
    text: 'Quel navigateur a donné son prénom à l’Amérique ?',
    choices: ['Amerigo Vespucci', 'Vasco de Gama', 'Jacques Cartier', 'Hernán Cortés'],
    rightAnswer: 0,
    otherThemes: ['Géographie'],
    difficulty: 'medium',
    explanation:
      'Il a compris que ces terres étaient un nouveau continent, et pas l’Asie. Un cartographe lui a rendu hommage en 1507.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : au Moyen Âge, on a jugé des animaux devant un tribunal.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Animaux', 'Insolite'],
    difficulty: 'medium',
    explanation:
      'À Falaise, en 1386, une truie qui avait tué un enfant a été jugée, condamnée à mort et pendue.',
  },
  {
    type: 'number',
    text: 'Environ combien de soldats de terre cuite gardent la tombe du premier empereur de Chine ?',
    rightAnswer: 8000,
    margin: 5000,
    unit: 'soldats',
    otherThemes: ['Art et monuments'],
    difficulty: 'medium',
    explanation:
      'Cette armée devait protéger l’empereur dans l’au-delà. Le nombre est estimé, car beaucoup de soldats sont encore enterrés.',
  },
  {
    type: 'choice',
    text: 'De quel pays venait la reine Marie-Antoinette ?',
    choices: ['La Prusse', 'La Pologne', 'L’Autriche', 'L’Espagne'],
    rightAnswer: 2,
    difficulty: 'medium',
    explanation:
      'Née à Vienne, Marie-Antoinette a épousé le futur Louis XVI à 14 ans, pour renforcer l’alliance entre les deux pays.',
  },
  {
    type: 'text',
    text: 'Quelle maladie a tué au moins un tiers des Européens au XIVe siècle ?',
    rightAnswer: 'La peste',
    variants: ['Peste noire', 'Grande peste', 'Peste bubonique', 'Mort noire'],
    nearMisses: ['Le choléra', 'La variole', 'La grippe espagnole'],
    otherThemes: ['Sciences'],
    difficulty: 'medium',
    explanation:
      'Sa bactérie se transmet surtout par les piqûres de puces. Arrivée par bateau en 1347, la peste a vite traversé l’Europe.',
  },
  {
    type: 'number',
    text: 'Environ combien d’heures a duré le vol de Lindbergh, seul au-dessus de l’Atlantique, en 1927 ?',
    rightAnswer: 33,
    margin: 20,
    unit: 'heures',
    difficulty: 'medium',
    explanation:
      'Lindbergh a parcouru environ 5 800 km sans escale, de New York à Paris, à quelque 170 km/h. Il a lutté contre le sommeil.',
  },
  {
    type: 'choice',
    text: 'Quelle était la capitale des Aztèques ?',
    choices: ['Cuzco', 'Chichén Itzá', 'Tenochtitlan', 'Teotihuacan'],
    rightAnswer: 2,
    otherThemes: ['Géographie'],
    difficulty: 'hard',
    explanation:
      'Elle était bâtie sur une île, là où se trouve Mexico aujourd’hui. Cuzco, elle, était la capitale des Incas.',
  },
  {
    type: 'choice',
    text: 'Sur quoi les Athéniens écrivaient-ils le nom de l’homme à exiler ?',
    choices: ['Des pièces', 'Des feuilles', 'Des peaux', 'Des tessons'],
    rightAnswer: 3,
    otherWordings: [
      'Des tessons de poterie',
      'Des poteries',
      'Morceaux de poterie',
      'Débris de poterie',
      'Éclats de poterie',
      'De la céramique',
      'Morceaux de céramique',
      'Des vases',
      'Des vases brisés',
      'Des vases cassés',
      'Morceaux de vase',
      'Des pots cassés',
      'De l’argile',
      'Morceaux d’argile',
      'Ostraka',
      'Ostracon',
    ],
    otherThemes: ['Mots et expressions'],
    difficulty: 'hard',
    explanation:
      'Ces morceaux de poterie s’appelaient « ostraka » : de là vient le mot « ostracisme ».',
  },
  {
    type: 'text',
    text: 'Quelle reine celte a incendié Londres, en révolte contre les Romains ?',
    rightAnswer: 'Boadicée',
    variants: ['Boudica', 'Boudicca'],
    nearMisses: ['Cléopâtre', 'Guenièvre', 'Marie Stuart'],
    difficulty: 'hard',
    explanation:
      'Les Romains avaient pris ses terres et l’avaient fait fouetter. Vers l’an 60, elle a soulevé son peuple, les Icènes.',
  },
  {
    type: 'number',
    text: 'En quelle année Charlemagne a-t-il été couronné empereur ?',
    rightAnswer: 800,
    margin: 150,
    difficulty: 'hard',
    explanation:
      'Charlemagne régnait déjà sur une grande partie de l’Europe. Le pape l’a couronné à Rome, le jour de Noël.',
  },
  {
    type: 'choice',
    text: 'Quel empereur a fait construire Sainte-Sophie, à Constantinople ?',
    choices: ['Justinien', 'Constantin', 'Théodose', 'Héraclius'],
    rightAnswer: 0,
    otherThemes: ['Art et monuments'],
    difficulty: 'hard',
    explanation:
      'Une émeute avait brûlé l’église précédente, en 532. Il a fait bâtir celle-ci en cinq ans, avec une immense coupole.',
  },
  {
    type: 'text',
    text: 'Quelle femme pharaon s’est fait représenter avec une fausse barbe ?',
    rightAnswer: 'Hatchepsout',
    variants: [],
    nearMisses: ['Néfertiti', 'Cléopâtre', 'Néfertari'],
    difficulty: 'hard',
    explanation:
      'La fausse barbe était un signe du pouvoir des pharaons, presque tous des hommes. Elle a régné une vingtaine d’années.',
  },
  {
    type: 'number',
    text: 'Combien de caisses de thé a-t-on jetées à la mer lors de la Boston Tea Party, en 1773 ?',
    rightAnswer: 342,
    margin: 250,
    unit: 'caisses',
    difficulty: 'hard',
    explanation:
      'Les colons refusaient de payer une taxe anglaise sur le thé. Ils ont vidé trois navires : plus de 40 tonnes en tout.',
  },
  {
    type: 'choice',
    text: 'Vrai ou faux : les Romains lavaient leur linge avec de l’urine.',
    choices: ['Vrai', 'Faux'],
    rightAnswer: 0,
    otherThemes: ['Insolite'],
    difficulty: 'hard',
    explanation:
      'L’urine vieillie contient de l’ammoniaque, qui enlève la graisse. L’empereur Vespasien a même taxé son commerce.',
  },
  {
    type: 'text',
    text: 'Quel homme d’État, surnommé « le chancelier de fer », a unifié l’Allemagne en 1871 ?',
    rightAnswer: 'Otto von Bismarck',
    variants: ['Bismarck', 'Von Bismarck', 'Otto Bismarck'],
    nearMisses: ['Hindenburg', 'Metternich', 'Guillaume Ier'],
    difficulty: 'hard',
    explanation:
      'Ministre du roi de Prusse, il a réuni les États allemands après trois guerres : contre le Danemark, l’Autriche et la France.',
  },
  {
    type: 'choice',
    text: 'Quel pays a colonisé le Rwanda avant la Belgique ?',
    choices: ['La France', 'Le Portugal', 'L’Allemagne', 'L’Italie'],
    rightAnswer: 2,
    otherThemes: ['Belgique'],
    difficulty: 'hard',
    explanation:
      'Le Rwanda faisait partie de l’Afrique orientale allemande. Les troupes belges l’ont pris en 1916, depuis le Congo voisin.',
  },
  {
    type: 'choice',
    text: 'Sous le tsar Pierre le Grand, que ne pouvait-on garder qu’en payant un impôt ?',
    choices: ['Ses bijoux', 'Son prénom', 'Sa barbe', 'Son épée'],
    rightAnswer: 2,
    otherWordings: ['Barbe', 'Une longue barbe', 'Sa moustache', 'Barbe et moustache', 'Ses poils'],
    difficulty: 'hard',
    explanation:
      'Le tsar voulait que les Russes ressemblent aux Européens de l’Ouest. Celui qui payait recevait un jeton à montrer.',
  },
  {
    type: 'choice',
    text: 'En 1859, la mort de quel animal a failli déclencher une guerre entre Américains et Britanniques ?',
    choices: ['Un cochon', 'Un cheval', 'Un aigle', 'Un chien'],
    rightAnswer: 0,
    otherWordings: ['Un porc', 'Un porcelet', 'Une truie', 'Un verrat'],
    otherThemes: ['Animaux'],
    difficulty: 'hard',
    explanation:
      'Il mangeait les pommes de terre d’un Américain, qui l’a abattu, sur une île que les deux pays se disputaient.',
  },
  {
    type: 'choice',
    text: 'Après la bataille de Waterloo, avec quoi a-t-on fabriqué des dentiers ?',
    choices: ['Des boutons', 'Des balles de fusil', 'Les dents des morts', 'Des sabots'],
    rightAnswer: 2,
    otherWordings: [
      'Des dents',
      'Des dents de soldats',
      'Des dents humaines',
      'De vraies dents',
      'Des dents de cadavres',
    ],
    otherThemes: ['Belgique'],
    difficulty: 'medium',
    explanation:
      'De vraies dents semblaient plus naturelles que l’ivoire. En anglais, on parlait de « dents de Waterloo ».',
  },
  {
    type: 'choice',
    text: 'En Angleterre, quel service rendait autrefois un « knocker-up » ?',
    choices: ['Ouvrir les serrures', 'Battre les tapis', 'Casser les noix', 'Réveiller les gens'],
    rightAnswer: 3,
    otherWordings: [
      'Réveiller les ouvriers',
      'Le réveil',
      'Frapper aux portes',
      'Toquer aux fenêtres',
      'Frapper aux fenêtres',
      'Réveil humain',
    ],
    otherThemes: ['Mots et expressions'],
    difficulty: 'hard',
    explanation:
      'Peu d’ouvriers avaient un réveil. On tapait donc à leur fenêtre avec une longue perche, pour quelques sous par semaine.',
  },
  {
    type: 'choice',
    text: 'Pendant la Première Guerre mondiale, avec quoi faisait-on les poches de gaz des zeppelins ?',
    choices: ['Des boyaux de vache', 'De la soie', 'Du papier huilé', 'Des sacs à pain'],
    rightAnswer: 0,
    otherWordings: [
      'Des boyaux',
      'Des intestins',
      'Des intestins de vache',
      'Des tripes',
      'Des boyaux de bœuf',
    ],
    otherThemes: ['Sciences'],
    difficulty: 'hard',
    explanation:
      'La membrane de ces boyaux est légère et laisse peu passer l’hydrogène. Il en fallait environ 250 000 pour un seul zeppelin.',
  },
  {
    type: 'choice',
    text: 'En 1912, qu’est-ce qui a ralenti la balle tirée sur Theodore Roosevelt ?',
    choices: ['Un discours', 'Une bible', 'Une montre', 'Une médaille'],
    rightAnswer: 0,
    otherWordings: [
      'Un étui à lunettes',
      'Des lunettes',
      'Des feuilles',
      'Du papier',
      'Le texte de son discours',
      'Son discours',
    ],
    difficulty: 'medium',
    explanation:
      'Le texte, 50 pages pliées, était dans sa poche avec un étui à lunettes. Blessé, Roosevelt a quand même parlé longtemps.',
  },
];
