export type Genre = "homme" | "femme" | "mixte";

export interface Product {
  ref: string;
  nom: string;
  marque: string;
  genre: Genre;
  prix: number;
  contenance: string;
  famille: string;
  notes: { tete: string[]; coeur: string[]; fond: string[] };
  description: string;
  nouveaute?: boolean;
  stockLimite?: boolean;
}

export const PRIX_UNIQUE = 28;

export const produits: Product[] = [
  // ── HOMMES ──
  {
    ref: "1",
    nom: "Habit Rouge",
    marque: "Guerlain",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental épicé",
    notes: {
      tete: ["Bergamote", "Citron", "Pamplemousse"],
      coeur: ["Rose", "Jasmin", "Ylang-ylang"],
      fond: ["Santal", "Vanille", "Cuir"],
    },
    description:
      "Inspiré de l'élégance classique, ce parfum oriental épicé déploie une chaleur enveloppante. Un voyage olfactif entre tradition et modernité.",
  },
  {
    ref: "14",
    nom: "Chrome",
    marque: "Azzaro",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aquatique frais",
    notes: {
      tete: ["Néroli", "Bergamote", "Ananas"],
      coeur: ["Jasmin", "Cardamome", "Rose"],
      fond: ["Bois de santal", "Musc", "Ambre"],
    },
    description:
      "Frais et aquatique, ce parfum incarne la liberté et la modernité. Léger et élégant, il convient à toutes les occasions.",
  },
  {
    ref: "21",
    nom: "Eau Sauvage",
    marque: "Azzaro",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Hespéridé boisé",
    notes: {
      tete: ["Citron", "Bergamote", "Basilic"],
      coeur: ["Jasmin", "Patchouli", "Rosewood"],
      fond: ["Oakmoss", "Vétiver", "Musc"],
    },
    description:
      "Symbole d'élégance masculine intemporelle, ce parfum hespéridé boisé reste une référence absolue depuis des décennies.",
  },
  {
    ref: "36",
    nom: "Azzaro",
    marque: "Calvin Klein",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatic Fougère",
    notes: {
      tete: ["Anis", "Verveine", "Basilic"],
      coeur: ["Romarin", "Cardamome", "Géranium"],
      fond: ["Oakmoss", "Vétiver", "Santal"],
    },
    description:
      "Un classique aromatic fougère qui marie herbes aromatiques et bois nobles pour un résultat à la fois viril et sophistiqué.",
  },
  {
    ref: "40",
    nom: "CK One",
    marque: "Calvin Klein",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Hespéridé floral",
    notes: {
      tete: ["Bergamote", "Citron vert", "Ananas"],
      coeur: ["Violette", "Rose", "Jasmin"],
      fond: ["Musc", "Ambre", "Cèdre"],
    },
    description:
      "Pionnier des fragrances unisexes, ce parfum frais et citronné a révolutionné la parfumerie moderne dans les années 90.",
  },
  {
    ref: "41",
    nom: "Acqua Di Gio",
    marque: "Giorgio Armani",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aquatique frais",
    notes: {
      tete: ["Citron", "Bergamote", "Néroli"],
      coeur: ["Jasmin", "Calone", "Rose marine"],
      fond: ["Cèdre", "Patchouli", "Musc blanc"],
    },
    description:
      "L'essence de la Méditerranée en flacon. Ce parfum aquatique évoque les eaux cristallines et les brises marines de la côte italienne.",
  },
  {
    ref: "42",
    nom: "Le Male",
    marque: "Jean Paul Gaultier",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental fougère",
    notes: {
      tete: ["Lavande", "Menthe", "Cardamome"],
      coeur: ["Fleur d'oranger", "Cannelle", "Cumin"],
      fond: ["Musc", "Vanille", "Santal"],
    },
    description:
      "Audacieux et séduisant, ce parfum oriental fougère capture la sensualité masculine avec une touche de douce transgression.",
  },
  {
    ref: "55",
    nom: "Hugo",
    marque: "Hugo Boss",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatique aquatique",
    notes: {
      tete: ["Pomme verte", "Menthe", "Citron vert"],
      coeur: ["Lavande", "Peach", "Cumin"],
      fond: ["Cèdre", "Oakmoss", "Musc"],
    },
    description:
      "Rebelle et rafraîchissant, ce parfum aromatique aquatique est l'expression de l'indépendance et de l'énergie juvénile.",
  },
  {
    ref: "75",
    nom: "Allure",
    marque: "Chanel",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental boisé",
    notes: {
      tete: ["Citron", "Bergamote", "Mandarine"],
      coeur: ["Géranium", "Vétiver", "Poivre"],
      fond: ["Vanille", "Cèdre", "Tonka"],
    },
    description:
      "Sophistiqué et sensuel, ce parfum oriental boisé est l'incarnation du charisme masculin selon la vision de Chanel.",
  },
  {
    ref: "87",
    nom: "Fahrenheit",
    marque: "Christian Dior",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Chypré boisé",
    notes: {
      tete: ["Lavande", "Bergamote", "Mandarine"],
      coeur: ["Violette", "Clou de girofle", "Seringa"],
      fond: ["Cèdre", "Cuir", "Musc"],
    },
    description:
      "Iconique et indémodable, ce parfum chypré boisé dégage une chaleur intense et une virilité assumée qui ne laisse personne indifférent.",
  },
  {
    ref: "99",
    nom: "One Million",
    marque: "Paco Rabanne",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental boisé épicé",
    notes: {
      tete: ["Pamplemousse", "Menthe", "Sang"],
      coeur: ["Rose", "Cannelle", "Épices"],
      fond: ["Cuir", "Ambre", "Patchouli"],
    },
    description:
      "Flamboyant et opulent, ce parfum oriental épicé est devenu un symbole de succès et d'audace. Son sillage doré est inoubliable.",
  },
  {
    ref: "122",
    nom: "Terre d'Hermès",
    marque: "Hermès",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Hespéridé boisé minéral",
    notes: {
      tete: ["Orange", "Pamplemousse", "Poivre"],
      coeur: ["Flint", "Géranium", "Poivre"],
      fond: ["Vétiver", "Cèdre", "Patchouli"],
    },
    description:
      "Une méditation sur la nature entre ciel et terre. Ce parfum hespéridé minéral capture l'essence de la masculinité contemporaine.",
  },
  {
    ref: "125",
    nom: "Bleu",
    marque: "Chanel",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatique boisé",
    notes: {
      tete: ["Citron", "Menthe", "Pamplemousse"],
      coeur: ["Gingembre", "Jasmin", "Nutmeg"],
      fond: ["Cèdre", "Santal", "Encens"],
    },
    description:
      "Déclaration d'indépendance olfactive, ce parfum aromatique boisé allie fraîcheur et profondeur dans une harmonie parfaite.",
  },
  {
    ref: "152",
    nom: "La Nuit de L'Homme",
    marque: "Yves Saint Laurent",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental boisé épicé",
    notes: {
      tete: ["Cardamome", "Lavande", "Estragon"],
      coeur: ["Cèdre", "Cumin", "Vétiver"],
      fond: ["Fève tonka", "Coumarine", "Ambre"],
    },
    description:
      "Mystérieux et envoûtant, ce parfum oriental boisé est l'expression de la séduction nocturne. Son sillage chaud et épicé captive les sens.",
  },
  {
    ref: "153",
    nom: "Invictus",
    marque: "Paco Rabanne",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatique aquatique",
    notes: {
      tete: ["Pamplemousse", "Notes marines", "Laurier"],
      coeur: ["Jasmin", "Guaïac", "Géranium"],
      fond: ["Oakmoss", "Ambre gris", "Musc"],
    },
    description:
      "Un parfum conquérant pour l'homme d'action. Frais, vibrant, taillé pour les victorieux qui savent ce qu'ils veulent.",
  },
  {
    ref: "173",
    nom: "Sauvage",
    marque: "Christian Dior",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatique fougère",
    notes: {
      tete: ["Calabrian Bergamot", "Poivre"],
      coeur: ["Lavande", "Géranium", "Poivre Sichuan"],
      fond: ["Ambroxan", "Cèdre", "Labdanum"],
    },
    description:
      "Radical et noble, tel un ciel de la nuit désertique. Ce parfum hespéridé épicé est une ode à la liberté et à l'espace.",
  },
  {
    ref: "185",
    nom: "Wanted",
    marque: "Azzaro",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatique épicé",
    notes: {
      tete: ["Citron", "Cardamome", "Juniper Berry"],
      coeur: ["Orris", "Cade", "Poivre de Guinée"],
      fond: ["Vétiver", "Ambre", "Gaïac"],
    },
    description:
      "Charismatique et rebelle, ce parfum aromatique épicé habille l'homme moderne d'une aura de mystère et de désirabilité.",
  },
  {
    ref: "187",
    nom: "Y",
    marque: "Yves Saint Laurent",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatique fougère",
    notes: {
      tete: ["Gingembre", "Bergamote", "Basilic"],
      coeur: ["Sauge", "Géranium", "Genévrier"],
      fond: ["Cèdre", "Ambre", "Vétiver"],
    },
    description:
      "Un manifeste de la masculinité moderne. Frais, boisé et ambrés, il s'impose comme le parfum de l'homme actif et ambitieux.",
  },
  {
    ref: "190",
    nom: "Déclaration",
    marque: "Cartier",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Boisé épicé",
    notes: {
      tete: ["Cardamome", "Cédrat", "Bergamote"],
      coeur: ["Coriandre", "Vétiver", "Noix de muscade"],
      fond: ["Cèdre", "Cuir", "Musc"],
    },
    description:
      "Une déclaration d'élégance sobre. Ce parfum boisé épicé incarne la noblesse discrète et la sophistication à la française.",
  },
  {
    ref: "191",
    nom: "Le Beau",
    marque: "Jean Paul Gaultier",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatique boisé",
    notes: {
      tete: ["Noix de coco", "Bergamote", "Menthe"],
      coeur: ["Bois de Santal", "Bois d'Ambre"],
      fond: ["Musc blanc", "Ambre"],
    },
    description:
      "Solaire et sensuel, ce parfum aromatique boisé évoque la beauté masculine et les plaisirs simples d'une journée ensoleillée.",
  },
  {
    ref: "197",
    nom: "Bois d'Argent",
    marque: "Christian Dior",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Boisé iris",
    notes: {
      tete: ["Iris", "Cèdre", "Mastic"],
      coeur: ["Ambrette", "Poivre blanc", "Cyprès"],
      fond: ["Bois de santal", "Ambre", "Musc"],
    },
    description:
      "Précieux et raffiné, ce parfum boisé iris allie la poudre de l'iris aux chaleurs du bois pour une composition d'une rare élégance.",
  },
  {
    ref: "199",
    nom: "Stronger With You",
    marque: "Giorgio Armani",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental gourmand",
    notes: {
      tete: ["Cardamome", "Sauge", "Violet leaf"],
      coeur: ["Châtaigne", "Jasmin", "Cèdre"],
      fond: ["Vanille", "Musc", "Ambre"],
    },
    description:
      "Doux et chaleureux, ce parfum oriental gourmand exprime la tendresse et la force d'un lien amoureux authentique.",
  },
  {
    ref: "201",
    nom: "Scandal",
    marque: "Jean Paul Gaultier",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental boisé",
    notes: {
      tete: ["Bergamote", "Poivre rouge", "Pamplemousse"],
      coeur: ["Miel", "Lavande", "Cannelle"],
      fond: ["Patchouli", "Vétiver", "Labdanum"],
    },
    description:
      "Provocateur et irrésistible, ce parfum oriental boisé joue sur la tension entre le sucré et l'épicé pour un résultat scandaleusement séduisant.",
  },
  {
    ref: "208",
    nom: "Phantom",
    marque: "Paco Rabanne",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatique woody",
    notes: {
      tete: ["Citron jaune", "Lavande", "Ananas"],
      coeur: ["Vetiver", "Guaiac wood"],
      fond: ["Vanille", "Musc blanc"],
    },
    description:
      "Ultra-moderne et audacieux, ce parfum futuriste joue sur les contrastes entre fraîcheur et chaleur dans un sillage électrisant.",
  },
  {
    ref: "210",
    nom: "Only The Brave",
    marque: "Diesel",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatique boisé",
    notes: {
      tete: ["Citron", "Cèdre", "Bergamote"],
      coeur: ["Lavande", "Violette", "Ambre"],
      fond: ["Cuir", "Bois de cèdre"],
    },
    description:
      "Pour ceux qui osent. Ce parfum aromatique boisé incarne le courage et l'authenticité d'un homme qui assume pleinement qui il est.",
  },
  {
    ref: "212",
    nom: "Gentlemen",
    marque: "Givenchy",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatique fougère",
    notes: {
      tete: ["Poivre rose", "Bergamote", "Iris"],
      coeur: ["Patchouli", "Lavande", "Vétiver"],
      fond: ["Cèdre", "Ambre", "Vanille"],
    },
    description:
      "Un homme de caractère et de style. Ce fougère aromatique déploie une élégance affirmée avec une pointe de sensualité discrète.",
  },
  {
    ref: "213",
    nom: "Bad Boy",
    marque: "Carolina Herrera",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Boisé épicé",
    notes: {
      tete: ["Poivre noir", "Cacao", "Bergamote"],
      coeur: ["Sauge", "Cèdre", "Géranium"],
      fond: ["Tonka", "Ambre gris", "Vétiver"],
    },
    description:
      "L'équilibre parfait entre lumière et obscurité. Ce parfum boisé épicé capture la dualité de l'homme moderne : élégant le jour, séducteur la nuit.",
  },
  {
    ref: "219",
    nom: "K",
    marque: "Dolce & Gabbana",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatique boisé",
    notes: {
      tete: ["Bergamote", "Cardamome", "Coriandre"],
      coeur: ["Vétiver", "Tabac", "Noix de muscade"],
      fond: ["Ambre", "Patchouli", "Musc"],
    },
    description:
      "Masculin et affirmé, ce parfum aromatique boisé affirme une identité forte et un charisme naturel qui impose le respect.",
    stockLimite: true,
  },
  {
    ref: "220",
    nom: "This Is Him!",
    marque: "Zadig & Voltaire",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Aromatique boisé",
    notes: {
      tete: ["Cardamome", "Géranium", "Lime"],
      coeur: ["Cèdre de l'Atlas", "Coriandre"],
      fond: ["Caoutchouc", "Musc blanc"],
    },
    description:
      "Rock et élégant, ce parfum aromatique boisé incarne la liberté d'un homme qui ne suit que ses propres règles.",
  },
  {
    ref: "225",
    nom: "Boss Bottled",
    marque: "Hugo Boss",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Fruité boisé épicé",
    notes: {
      tete: ["Pomme", "Citron", "Prune"],
      coeur: ["Géranium", "Cannelle", "Clou de girofle"],
      fond: ["Santal", "Cèdre", "Vétiver"],
    },
    description:
      "Confort et élégance se rencontrent dans ce parfum fruité boisé épicé, signature d'un homme accompli et confiant.",
  },
  {
    ref: "226",
    nom: "Million Gold",
    marque: "VPS DIRECT",
    genre: "homme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental boisé doré",
    notes: {
      tete: ["Pamplemousse", "Bergamote", "Mandarine"],
      coeur: ["Rose absolue", "Oud", "Épices dorées"],
      fond: ["Ambre", "Musc", "Santal"],
    },
    description:
      "Création exclusive VPS DIRECT. Un parfum opulent qui capture l'or liquide dans chaque goutte. Chaleureux, précieux et inoubliable.",
  },

  // ── FEMMES ──
  {
    ref: "33",
    nom: "Chanel N°5",
    marque: "Chanel",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral aldéhydé",
    notes: {
      tete: ["Aldéhydes", "Néroli", "Ylang-ylang"],
      coeur: ["Rose", "Jasmin", "Iris"],
      fond: ["Civette", "Vétiver", "Santal"],
    },
    description:
      "Légende absolue de la parfumerie mondiale. Ce floral aldéhydé emblématique incarne la féminité dans toute sa splendeur intemporelle.",
  },
  {
    ref: "50",
    nom: "Trésor",
    marque: "Lancôme",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral rose",
    notes: {
      tete: ["Bergamote", "Citron", "Nectarine"],
      coeur: ["Rose", "Iris", "Lilas"],
      fond: ["Ambregris", "Musc", "Pêche"],
    },
    description:
      "Un parfum tendre comme une déclaration d'amour. Ce floral doux et romantique est une célébration de la féminité la plus pure.",
  },
  {
    ref: "63",
    nom: "J'Adore",
    marque: "Christian Dior",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral fruité",
    notes: {
      tete: ["Melon", "Pêche", "Poire"],
      coeur: ["Orchidée", "Violet", "Rose"],
      fond: ["Mûre", "Cèdre", "Musc"],
    },
    description:
      "Quintessence de la féminité absolue. Ce parfum floral fruité sublime le corps féminin avec une sensualité dorée et lumineuse.",
  },
  {
    ref: "68",
    nom: "Flower",
    marque: "Kenzo",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral poudré",
    notes: {
      tete: ["Violette", "Muguet"],
      coeur: ["Rose centifolia", "Pavot"],
      fond: ["Cachemire", "Vanille", "Opoponax"],
    },
    description:
      "Poétique et délicat, ce parfum floral poudré capture la beauté fragile d'une fleur unique au milieu du béton de la ville.",
  },
  {
    ref: "80",
    nom: "Shalimar",
    marque: "Guerlain",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental vanillé",
    notes: {
      tete: ["Citron", "Bergamote", "Agrumes"],
      coeur: ["Iris", "Jasmin", "Rose"],
      fond: ["Vanille", "Opoponax", "Cuir"],
    },
    description:
      "Né d'une histoire d'amour légendaire, ce parfum oriental vanillé enveloppe comme un voile de soie. Un chef-d'œuvre de l'art olfactif.",
  },
  {
    ref: "81",
    nom: "Angel",
    marque: "Thierry Mugler",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental gourmand",
    notes: {
      tete: ["Melon", "Fraise des bois", "Bergamote"],
      coeur: ["Caramel", "Chocolat", "Miel"],
      fond: ["Patchouli", "Musc", "Vanille"],
    },
    description:
      "Révolutionnaire et addictif, ce parfum oriental gourmand a réinventé la parfumerie féminine avec son alliance unique de cacao et patchouli.",
  },
  {
    ref: "91",
    nom: "Melle Coco",
    marque: "Chanel",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental boisé",
    notes: {
      tete: ["Pamplemousse", "Mandarine", "Néroli"],
      coeur: ["Rose de Mai", "Jasmin grandiflorum"],
      fond: ["Cèdre", "Musc", "Vétiver"],
    },
    description:
      "Vif, inattendu, vivant. Ce parfum oriental boisé capture l'esprit libre et la femme de caractère qui refuse les contraintes.",
  },
  {
    ref: "94",
    nom: "Alien",
    marque: "Thierry Mugler",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral boisé ambré",
    notes: {
      tete: ["Jasmin sambac"],
      coeur: ["Hélione", "Bois de cachemire"],
      fond: ["Ambre blanc", "Cèdre"],
    },
    description:
      "Mystérieux comme un rayon de soleil qui filtre entre les pierres. Ce floral boisé ambré unique transcende les frontières du temps.",
  },
  {
    ref: "95",
    nom: "Amor Amor",
    marque: "Cacharel",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral oriental",
    notes: {
      tete: ["Pamplemousse", "Mandarine", "Groseille"],
      coeur: ["Magnolia", "Gardénia", "Fleur d'oranger"],
      fond: ["Vanille", "Musc", "Patchouli"],
    },
    description:
      "Lumineux et romantique, ce parfum floral oriental est une déclaration d'amour effrontée et joyeuse pour toute une génération.",
  },
  {
    ref: "133",
    nom: "Hypnotic Poison",
    marque: "Christian Dior",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental doux",
    notes: {
      tete: ["Noix de coco", "Jacaranda"],
      coeur: ["Jasmin", "Sambac", "Bois de rose"],
      fond: ["Vanille", "Amande", "Musc"],
    },
    description:
      "Envoûtant comme un sort d'amour. Ce parfum oriental doux mêle l'opulence de la vanille à la sensualité de l'amande pour un résultat hypnotique.",
  },
  {
    ref: "137",
    nom: "Insolence",
    marque: "Guerlain",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral violet",
    notes: {
      tete: ["Violette", "Bergamote", "Rose"],
      coeur: ["Iris", "Violette de Parme", "Freesia"],
      fond: ["Santal", "Musc", "Vétiver"],
    },
    description:
      "Insolemment belle. Ce parfum floral violet s'impose avec une confiance absolue, laissant un sillage violet intense et entêtant.",
  },
  {
    ref: "141",
    nom: "Lady Million",
    marque: "Paco Rabanne",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral chypré",
    notes: {
      tete: ["Néroli", "Fleur d'oranger", "Pamplemousse"],
      coeur: ["Jasmin absolu", "Rose Arabica"],
      fond: ["Patchouli", "Oakmoss", "Miel"],
    },
    description:
      "L'opulence en flacon de diamant. Ce parfum floral chypré est une célébration de la femme triomphante et libre.",
  },
  {
    ref: "144",
    nom: "La Petite Robe Noire",
    marque: "Guerlain",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral fruité gourmand",
    notes: {
      tete: ["Bergamote", "Cassis", "Citron"],
      coeur: ["Rose thé", "Iris", "Pivoine"],
      fond: ["Amande", "Patchouli", "Musc"],
    },
    description:
      "Aussi intemporel qu'une petite robe noire. Ce parfum floral fruité gourmand habille la femme moderne avec une élégance espiègle.",
  },
  {
    ref: "145",
    nom: "La Vie Est Belle",
    marque: "Lancôme",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Gourmand floral",
    notes: {
      tete: ["Cassis", "Poire"],
      coeur: ["Iris", "Jasmin", "Rose"],
      fond: ["Praline", "Vanille", "Patchouli"],
    },
    description:
      "Une déclaration de bonheur. Ce parfum gourmand floral célèbre la liberté de vivre sa propre vie, dans toute sa douceur et sa lumière.",
  },
  {
    ref: "171",
    nom: "Black Opium",
    marque: "Yves Saint Laurent",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral gourmand",
    notes: {
      tete: ["Pamplemousse rose", "Poire", "Fleur d'oranger"],
      coeur: ["Café", "Jasmin"],
      fond: ["Vanille", "Patchouli", "Cèdre"],
    },
    description:
      "Addictif et électrisant. Ce parfum floral gourmand au cœur de café noir est le parfum de l'hédonisme féminin moderne.",
  },
  {
    ref: "172",
    nom: "Si",
    marque: "Giorgio Armani",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral chypré",
    notes: {
      tete: ["Cassis", "Mandarine", "Bergamote"],
      coeur: ["Rose de mai", "Freesia", "Jasmin"],
      fond: ["Patchouli", "Ambre", "Vanille bourbon"],
    },
    description:
      "Oui à la liberté. Oui à la passion. Ce parfum floral chypré est l'affirmation d'une féminité moderne, forte et épanouie.",
  },
  {
    ref: "176",
    nom: "La Nuit Trésor",
    marque: "Lancôme",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral fruité",
    notes: {
      tete: ["Framboise", "Rose thé"],
      coeur: ["Rose de nuit", "Jasmin"],
      fond: ["Vanille", "Patchouli"],
    },
    description:
      "Un trésor révélé par la nuit. Ce parfum floral fruité capture la magie des nuits étoilées avec une sensualité rosée et lumineuse.",
  },
  {
    ref: "178",
    nom: "Mon Guerlain",
    marque: "Guerlain",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral lavande gourmand",
    notes: {
      tete: ["Bergamote", "Melon"],
      coeur: ["Lavande ultra", "Jasmin sambac"],
      fond: ["Vanille tahitienne", "Coumarine", "Santal"],
    },
    description:
      "Un parfum qui capture la liberté sauvage et la douceur. Ce floral lavande gourmand est une invitation au voyage vers les paysages provençaux.",
  },
  {
    ref: "183",
    nom: "Olympéa",
    marque: "Paco Rabanne",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral aquatique",
    notes: {
      tete: ["Poivre vert", "Mandarine"],
      coeur: ["Fleur de sel", "Jasmin tiare"],
      fond: ["Cèdre", "Musc cachemire", "Santal"],
    },
    description:
      "Puissante comme une déesse. Ce parfum floral aquatique incarne la force indomptable et la beauté sculpturale d'une femme moderne.",
  },
  {
    ref: "189",
    nom: "Scandal",
    marque: "Jean Paul Gaultier",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral boisé",
    notes: {
      tete: ["Néroli", "Tangelo"],
      coeur: ["Gardénia", "Miel"],
      fond: ["Caramel", "Patchouli", "Vétiver"],
    },
    description:
      "Séduisant et transgressif, ce parfum floral boisé est une ode à la femme qui ose briser les codes avec élégance et humour.",
  },
  {
    ref: "193",
    nom: "Aura Mugler",
    marque: "Thierry Mugler",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental boisé",
    notes: {
      tete: ["Bergamote", "Mandarine"],
      coeur: ["Rose", "Jasmin", "Framboise"],
      fond: ["Vanille", "Musc", "Patchouli"],
    },
    description:
      "Magnétique et prédatrice. Ce parfum oriental boisé révèle une aura animale et lumineuse pour la femme qui ensorcelle.",
  },
  {
    ref: "194",
    nom: "L'Interdit",
    marque: "Givenchy",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral blanc boisé",
    notes: {
      tete: ["Pamplemousse", "Poire"],
      coeur: ["Tuberose", "Jasmin", "Oranger"],
      fond: ["Patchouli", "Vétiver", "Santal"],
    },
    description:
      "L'interdit comme une invitation. Ce parfum floral blanc boisé enveloppe d'une aura à la fois pure et profondément sensuelle.",
  },
  {
    ref: "198",
    nom: "Libre",
    marque: "Yves Saint Laurent",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral aromatique",
    notes: {
      tete: ["Mandarine", "Petitgrain"],
      coeur: ["Lavande française", "Fleur d'oranger"],
      fond: ["Musc", "Vanille Bourbon", "Cèdre"],
    },
    description:
      "Un manifeste de liberté féminine. Ce parfum floral aromatique fusionne la lavande masculine et les floraux féminins dans une dualité audacieuse.",
  },
  {
    ref: "200",
    nom: "La Belle",
    marque: "Jean Paul Gaultier",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral fruité gourmand",
    notes: {
      tete: ["Poire", "Bergamote"],
      coeur: ["Fleur d'oranger", "Jasmin"],
      fond: ["Vanille", "Patchouli", "Ambre"],
    },
    description:
      "Belle comme un conte de fées revisité. Ce parfum floral fruité gourmand est un tourbillon de douceur et de sensualité accessible.",
  },
  {
    ref: "206",
    nom: "Voce Viva",
    marque: "Valentino",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral musqué",
    notes: {
      tete: ["Bergamote", "Mandarine", "Framboise"],
      coeur: ["Gardénia", "Rose", "Musc"],
      fond: ["Cèdre", "Musc blanc", "Vanille"],
    },
    description:
      "Exprimez-vous avec cette voix olfactive vibrante. Ce parfum floral musqué capture l'éclat et la vitalité d'une femme qui s'affirme.",
  },
  {
    ref: "207",
    nom: "My Way",
    marque: "Giorgio Armani",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral boisé",
    notes: {
      tete: ["Bergamote", "Néroli"],
      coeur: ["Fleur d'oranger d'Égypte", "Jasmin d'Inde", "Magnolia"],
      fond: ["Musc blanc", "Cèdre", "Vanille"],
    },
    description:
      "Un parfum de rencontres et d'ouverture au monde. Ce floral boisé célèbre la curiosité de la femme moderne et ses voyages intérieurs.",
  },
  {
    ref: "209",
    nom: "Fame",
    marque: "Paco Rabanne",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral boisé ambré",
    notes: {
      tete: ["Mandarine", "Cassis"],
      coeur: ["Jasmin", "Ylang-ylang"],
      fond: ["Santal", "Musc", "Vétiver"],
    },
    description:
      "Glamour futuriste et contemporain. Ce parfum floral boisé ambré est taillé pour une femme qui revendique son droit à l'excellence.",
  },
  {
    ref: "214",
    nom: "Idole",
    marque: "Lancôme",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral rose jasmin",
    notes: {
      tete: ["Bergamote", "Poivre rose"],
      coeur: ["Rose centifolia", "Jasmin"],
      fond: ["Musc", "Ambre", "Patchouli"],
    },
    description:
      "Pour celles qui s'imposent. Ce parfum floral rose jasmin est une déclaration d'idéalisme et d'engagement pour une génération en marche.",
  },
  {
    ref: "215",
    nom: "Good Girl",
    marque: "Carolina Herrera",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral gourmand",
    notes: {
      tete: ["Amande", "Café"],
      coeur: ["Jasmin sambac", "Tuberose"],
      fond: ["Cacao", "Tonka", "Patchouli"],
    },
    description:
      "Les bonnes filles vont au ciel, les mauvaises où elles veulent. Ce floral gourmand explore la dualité féminine avec un sillage addictif.",
  },
  {
    ref: "216",
    nom: "Angel Nova",
    marque: "Thierry Mugler",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral fruité",
    notes: {
      tete: ["Framboise", "Bergamote"],
      coeur: ["Rose absolue", "Jasmin"],
      fond: ["Patchouli", "Musc"],
    },
    description:
      "Une nouvelle ère pour l'ange. Ce parfum floral fruité réinvente l'iconique Angel dans une version plus lumineuse et florale.",
  },
  {
    ref: "218",
    nom: "Her",
    marque: "Burberry",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral fruité",
    notes: {
      tete: ["Myrtille", "Groseille", "Fraise"],
      coeur: ["Jasmin", "Rose"],
      fond: ["Musc ambré", "Santal"],
    },
    description:
      "L'esprit moderne de la femme britannique. Ce floral fruité vibre d'énergie, de liberté et d'une élégance nonchalante typiquement londonienne.",
  },
  {
    ref: "221",
    nom: "Q",
    marque: "Dolce & Gabbana",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral boisé",
    notes: {
      tete: ["Bergamote sicilienne", "Pamplemousse"],
      coeur: ["Iris", "Rose turque", "Jasmin"],
      fond: ["Bois de santal", "Musc", "Ambre"],
    },
    description:
      "Élégant et mystérieux comme la lettre qui lui donne son nom. Ce floral boisé incarne la quintessence de la sophistication féminine.",
    stockLimite: true,
  },
  {
    ref: "222",
    nom: "This Is Her!",
    marque: "Zadig & Voltaire",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral boisé",
    notes: {
      tete: ["Cèdre", "Pamplemousse"],
      coeur: ["Freesia", "Muguet", "Rose"],
      fond: ["Musc", "Bois de santal"],
    },
    description:
      "Rock, féminin et authentique. Ce parfum floral boisé est pour la femme qui vit à l'instinct et revendique sa vérité avec passion.",
  },
  {
    ref: "223",
    nom: "Paradoxe",
    marque: "Prada",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral boisé ambré",
    notes: {
      tete: ["Ambrette", "Neroli"],
      coeur: ["Jasmin aldéhydé", "Rose"],
      fond: ["Santal", "Musc", "Bois d'ambre"],
    },
    description:
      "Le parfum du paradoxe : permanent et changeant à la fois. Ce floral boisé ambré évolue sur la peau de manière unique pour chaque femme.",
  },
  {
    ref: "224",
    nom: "Divine",
    marque: "Jean Paul Gaultier",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Oriental floral",
    notes: {
      tete: ["Bergamote", "Mandarine", "Litchi"],
      coeur: ["Pivoine", "Jasmin", "Rose"],
      fond: ["Musc blanc", "Santal", "Vanille"],
    },
    description:
      "Divinement féminin. Ce parfum oriental floral est une célébration de la beauté dans sa forme la plus pure et transcendante.",
  },
  {
    ref: "227",
    nom: "Million Gold For Her",
    marque: "Paco Rabanne",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral oriental",
    notes: {
      tete: ["Rose", "Bergamote"],
      coeur: ["Jasmin", "Ylang-ylang"],
      fond: ["Santal doré", "Ambre", "Musc"],
    },
    description:
      "L'or comme seconde peau. Ce parfum floral oriental est une déclaration d'opulence pour la femme qui mérite ce qu'il y a de mieux.",
  },
  {
    ref: "228",
    nom: "Barenia",
    marque: "Hermès",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral boisé cuiré",
    notes: {
      tete: ["Mandarine", "Bergamote"],
      coeur: ["Rose", "Jasmin", "Iris"],
      fond: ["Cuir", "Vétiver", "Ambre"],
    },
    description:
      "Doux comme le cuir le plus précieux. Ce floral boisé cuiré est une invitation à la noblesse et au raffinement absolu.",
  },
  {
    ref: "229",
    nom: "La Bomba",
    marque: "Carolina Herrera",
    genre: "femme",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral fruité explosif",
    notes: {
      tete: ["Litchi", "Framboise", "Bergamote"],
      coeur: ["Pivoine", "Rose", "Freesia"],
      fond: ["Musc", "Cèdre", "Ambre rose"],
    },
    description:
      "Explosive et irrésistible ! Ce parfum floral fruité est une bombe de joie et de féminité qui s'impose dès les premiers instants.",
    nouveaute: true,
  },

  // ── MIXTE ──
  {
    ref: "02",
    nom: "Baccarat Rouge 540",
    marque: "Francis Kurkdjian",
    genre: "mixte",
    prix: PRIX_UNIQUE,
    contenance: "100 ml",
    famille: "Floral ambré boisé",
    notes: {
      tete: ["Jasmin", "Safran"],
      coeur: ["Ambroxan", "Cèdre"],
      fond: ["Fougère", "Ambre gris"],
    },
    description:
      "Le parfum le plus convoité du monde. Ce floral ambré boisé d'exception mêle jasmin et ambroxan dans une harmonie cristalline et addictive.",
  },
];

export function getProduitByRef(ref: string): Product | undefined {
  return produits.find((p) => p.ref === ref);
}

export function getSuggestions(product: Product, count = 4): Product[] {
  return produits
    .filter(
      (p) =>
        p.ref !== product.ref &&
        (p.genre === product.genre || p.famille === product.famille)
    )
    .slice(0, count);
}
