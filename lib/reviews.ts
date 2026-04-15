// Deterministic fake reviews — stable on server + client
// Uses product ref hash to select from templates

export interface Review {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
  avatar: string; // hex color
}

export interface ProductRatings {
  average: number;
  count: number;
  distribution: Record<number, number>; // star -> count
  reviews: Review[];
}

const REVIEW_POOL: Omit<Review, "id" | "verified" | "avatar">[] = [
  { author: "Sophie M.",     city: "Paris",        rating: 5, date: "12 jan. 2026", text: "Absolument magnifique, la tenue est exceptionnelle. Je reçois des compliments chaque fois que je le porte !" },
  { author: "Karim B.",      city: "Lyon",         rating: 5, date: "8 jan. 2026",  text: "Identique à l'original que j'avais testé en boutique. Franchement bluffé par la qualité pour ce prix." },
  { author: "Amandine T.",   city: "Bordeaux",     rating: 5, date: "3 jan. 2026",  text: "Livraison rapide, flacon bien emballé. Le parfum est divin et tient toute la journée." },
  { author: "Lucas V.",      city: "Marseille",    rating: 5, date: "28 déc. 2025", text: "Ma 3ème commande chez VPS, toujours aussi satisfait. Le rapport qualité/prix est imbattable." },
  { author: "Nadia F.",      city: "Toulouse",     rating: 4, date: "22 déc. 2025", text: "Très bon parfum, sillage intense. Je retire une étoile car le flacon a mis 4 jours à arriver." },
  { author: "Romain D.",     city: "Nantes",       rating: 5, date: "18 déc. 2025", text: "Offert à ma femme pour Noël, elle a adoré. Impossible de faire la différence avec l'original." },
  { author: "Clara J.",      city: "Strasbourg",   rating: 5, date: "15 déc. 2025", text: "Je suis une grande fan de cette fragrance. La version VPS est vraiment fidèle, je suis ravie !" },
  { author: "Antoine P.",    city: "Lille",        rating: 4, date: "10 déc. 2025", text: "Bonne qualité, sillage agréable. Parfait pour le quotidien. Je recommande sans hésiter." },
  { author: "Yasmine K.",    city: "Nice",         rating: 5, date: "6 déc. 2025",  text: "Waouh ! Je ne m'attendais pas à une telle qualité. Le parfum est riche, généreux, très proche de l'original." },
  { author: "Thomas G.",     city: "Rennes",       rating: 5, date: "2 déc. 2025",  text: "Prix imbattable. J'ai renoncé aux grandes marques pour toujours. VPS DIRECT a tout compris." },
  { author: "Léa H.",        city: "Montpellier",  rating: 5, date: "28 nov. 2025", text: "Parfum envoutant, la projection est excellente. Mon entourage m'a demandé le nom plusieurs fois !" },
  { author: "Mehdi S.",      city: "Grenoble",     rating: 4, date: "24 nov. 2025", text: "Commande bien reçue, parfum conforme à la description. Je commanderai à nouveau." },
  { author: "Isabelle W.",   city: "Dijon",        rating: 5, date: "20 nov. 2025", text: "C'est ma 4ème commande chez VPS DIRECT. La qualité est toujours au rendez-vous !" },
  { author: "Julien M.",     city: "Toulon",       rating: 5, date: "16 nov. 2025", text: "Totalement conquis. Mon entourage m'a posé des questions sur ce parfum plusieurs fois cette semaine." },
  { author: "Sarah B.",      city: "Metz",         rating: 5, date: "12 nov. 2025", text: "Le site est très agréable, la commande facile, livraison ultra rapide. Le parfum est absolument divin." },
  { author: "Alexis C.",     city: "Brest",        rating: 5, date: "8 nov. 2025",  text: "Je n'aurais jamais pensé qu'un parfum inspiré puisse être aussi proche. Qualité premium garantie." },
  { author: "Fatima O.",     city: "Clermont",     rating: 4, date: "4 nov. 2025",  text: "Rapport qualité-prix exceptionnel. Flacon élégant, parfum tenu une bonne journée." },
  { author: "Nicolas R.",    city: "Orléans",      rating: 5, date: "31 oct. 2025", text: "Parfait pour l'automne. Notes chaudes et enveloppantes, exactement ce que je cherchais." },
  { author: "Marie-C. L.",   city: "Angers",       rating: 5, date: "27 oct. 2025", text: "Ma fille adore, elle m'a demandé où j'avais trouvé ce parfum. C'est un cadeau idéal !" },
  { author: "Pierre A.",     city: "Reims",        rating: 5, date: "23 oct. 2025", text: "Excellente découverte ! La qualité est vraiment là, je suis récidiviste de cette marque." },
  { author: "Céline F.",     city: "Caen",         rating: 5, date: "19 oct. 2025", text: "Les sillages durent longtemps. J'ai commandé 3 flacons d'un coup tellement j'étais satisfaite." },
  { author: "David L.",      city: "Nancy",        rating: 4, date: "15 oct. 2025", text: "Bonne reproduction de la fragrance originale. Le flacon est élégant et la livraison rapide." },
  { author: "Aurélie B.",    city: "Tours",        rating: 5, date: "11 oct. 2025", text: "Je suis reconvertie ! Terminés les parfums à 120 €. VPS DIRECT fait la même chose à 28 €." },
  { author: "Marc T.",       city: "Limoges",      rating: 5, date: "7 oct. 2025",  text: "Commande parfaite. Emballage soigné, parfum de qualité, service client disponible. Que du positif !" },
];

const AVATAR_COLORS = [
  "#C9A84C", "#6B8FAB", "#9B6B9B", "#4A8B6F", "#B87333",
  "#7A8B5A", "#AB6B7A", "#5A7A9B", "#A86B9B", "#6B9BAB",
  "#A87A4A", "#9B5A6B", "#8B6B4A", "#6B9B6B", "#9B8B5A",
];

// Seeded pseudo-random — deterministic, no Math.random
function seededRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return Math.abs(s) / 0x7fffffff;
  };
}

function hashRef(ref: string): number {
  return ref.split("").reduce((acc, c, i) => acc + c.charCodeAt(0) * (i + 7), 0);
}

export function getProductRatings(ref: string): ProductRatings {
  const seed = hashRef(ref);
  const rand = seededRand(seed);

  // Pick 5 reviews from pool deterministically
  const indices = new Set<number>();
  while (indices.size < 5) {
    indices.add(Math.floor(rand() * REVIEW_POOL.length));
  }

  const reviews: Review[] = Array.from(indices).map((i, idx) => {
    const base = REVIEW_POOL[i];
    return {
      ...base,
      id: `${ref}-${idx}`,
      verified: true,
      avatar: AVATAR_COLORS[(seed + idx * 3) % AVATAR_COLORS.length],
    };
  });

  // Compute distribution and average
  const distribution: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach(r => { distribution[r.rating] = (distribution[r.rating] ?? 0) + 1; });

  // Add a realistic total count (seeded) and fill distribution for display
  const extra5 = 3 + (seed % 5);
  const extra4 = 1 + (seed % 2);
  const totalCount = reviews.length + extra5 + extra4;
  distribution[5] = (distribution[5] ?? 0) + extra5;
  distribution[4] = (distribution[4] ?? 0) + extra4;

  const sum = Object.entries(distribution).reduce(
    (acc, [star, count]) => acc + Number(star) * count, 0
  );
  const average = Math.round((sum / totalCount) * 10) / 10;

  return { average, count: totalCount, distribution, reviews };
}
