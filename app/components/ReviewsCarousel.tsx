"use client";

interface Review {
  id: number;
  name: string;
  city: string;
  rating: number;
  text: string;
  perfume: string;
  date: string;
  avatarColor: string;
}

const REVIEWS: Review[] = [
  { id: 1,  name: "Sophie M.",    city: "Paris",      rating: 5, text: "Incroyable rapport qualité/prix. La tenue est excellente, je reçois des compliments toute la journée !",      perfume: "Baccarat Rouge", date: "il y a 2 jours",   avatarColor: "#C9A84C" },
  { id: 2,  name: "Karim B.",     city: "Lyon",       rating: 5, text: "J'ai commandé 5 flacons. Chaque parfum est une réussite, impossible de faire un mauvais choix ici.",        perfume: "Acqua Di Gio",   date: "il y a 5 jours",   avatarColor: "#6B8FAB" },
  { id: 3,  name: "Amandine T.",  city: "Bordeaux",   rating: 5, text: "Livraison rapide, packaging soigné et surtout un parfum magnifique. Je recommande les yeux fermés.",        perfume: "Coco Mademoiselle", date: "il y a 1 semaine", avatarColor: "#9B6B9B" },
  { id: 4,  name: "Lucas V.",     city: "Marseille",  rating: 5, text: "Le parfum tient facilement 8h sur ma peau. Pour 28€ c'est tout simplement imbattable sur le marché.",      perfume: "Sauvage",        date: "il y a 3 jours",   avatarColor: "#4A8B6F" },
  { id: 5,  name: "Nadia F.",     city: "Toulouse",   rating: 5, text: "Ma commande est arrivée en 2 jours, bien emballée. L'odeur est identique à l'original que j'avais testé.",  perfume: "Black Opium",    date: "il y a 4 jours",   avatarColor: "#B87333" },
  { id: 6,  name: "Romain D.",    city: "Nantes",     rating: 5, text: "J'ai offert deux flacons en cadeau pour Noël, tout le monde a adoré. La qualité parle d'elle-même.",       perfume: "Le Male",        date: "il y a 6 jours",   avatarColor: "#7A8B5A" },
  { id: 7,  name: "Clara J.",     city: "Strasbourg", rating: 5, text: "Franchement bluffée. Je comparais avec mon original et la sillage est quasi identique. Bravo VPS !",       perfume: "Miss Dior",      date: "il y a 1 semaine", avatarColor: "#AB6B7A" },
  { id: 8,  name: "Antoine P.",   city: "Lille",      rating: 5, text: "Service client au top, réponse rapide, produit conforme. Je reviendrai acheter régulièrement.",             perfume: "Oud Wood",       date: "il y a 2 semaines", avatarColor: "#5A7A9B" },
  { id: 9,  name: "Yasmine K.",   city: "Nice",       rating: 5, text: "Le flacon est très bien fait et le parfum sent vraiment bon. Je l'utilise quotidiennement au bureau.",      perfume: "La Vie est Belle", date: "il y a 3 jours", avatarColor: "#C9A84C" },
  { id: 10, name: "Thomas G.",    city: "Rennes",     rating: 5, text: "Prix imbattable pour une qualité premium. J'ai renoncé aux grandes marques pour toujours !",              perfume: "Bleu de Chanel", date: "il y a 5 jours",   avatarColor: "#6B9BAB" },
  { id: 11, name: "Léa H.",       city: "Montpellier", rating: 5, text: "Parfum envoutant, tient toute la journée. Mon mari m'en a commandé 3 flacons d'un coup pour mon anniversaire !",  perfume: "J'adore",     date: "il y a 1 semaine", avatarColor: "#A86B9B" },
  { id: 12, name: "Mehdi S.",     city: "Grenoble",   rating: 5, text: "Commande reçue en 48h, emballage luxueux. Le parfum est exactement comme décrit. Très satisfait.",         perfume: "Terre d'Hermès", date: "il y a 4 jours",   avatarColor: "#8B6B4A" },
  { id: 13, name: "Isabelle W.",  city: "Dijon",      rating: 5, text: "C'est ma 4ème commande chez VPS DIRECT. La qualité est toujours au rendez-vous, je suis fidèle !",        perfume: "Chance",         date: "il y a 2 semaines", avatarColor: "#6B9B6B" },
  { id: 14, name: "Julien M.",    city: "Toulon",     rating: 5, text: "Sceptique au départ mais totalement conquis. Mon entourage m'a demandé le nom du parfum plusieurs fois.", perfume: "Fahrenheit",     date: "il y a 1 semaine", avatarColor: "#9B8B5A" },
  { id: 15, name: "Sarah B.",     city: "Metz",       rating: 5, text: "Le site est très agréable, la commande facile et la livraison ultra rapide. Le parfum est divin.",        perfume: "N°5",            date: "il y a 3 jours",   avatarColor: "#C9A84C" },
  { id: 16, name: "Alexis C.",    city: "Brest",      rating: 5, text: "Je n'aurais jamais pensé qu'un parfum inspiré puisse être aussi proche de l'original. Je suis bluffé !",  perfume: "Aventus",        date: "il y a 6 jours",   avatarColor: "#5A8B9B" },
  { id: 17, name: "Fatima O.",    city: "Clermont",   rating: 5, text: "Rapport qualité-prix exceptionnel. Le parfum tient bien et la présentation du flacon est très belle.",    perfume: "Good Girl",      date: "il y a 5 jours",   avatarColor: "#9B5A6B" },
  { id: 18, name: "Nicolas R.",   city: "Orléans",    rating: 5, text: "4ème commande, toujours aussi satisfait. La livraison est soignée et les parfums sont excellents.",       perfume: "Dior Homme",     date: "il y a 1 semaine", avatarColor: "#4A6B8B" },
  { id: 19, name: "Marie-Claire L.", city: "Angers", rating: 5, text: "Cadeau idéal pour un budget maîtrisé. Ma fille a adoré, elle m'a demandé où j'avais trouvé ce parfum.", perfume: "Alien",           date: "il y a 4 jours",   avatarColor: "#8B5A9B" },
  { id: 20, name: "Pierre A.",    city: "Reims",      rating: 5, text: "Excellente découverte ! La qualité est vraiment là et le rapport avec le prix est inégalable en France.", perfume: "OUD Satin Mood", date: "il y a 2 jours",   avatarColor: "#A87A4A" },
];

function getInitials(name: string) {
  return name.split(" ").slice(0, 2).map(n => n[0]).join("").toUpperCase();
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="11" height="11" viewBox="0 0 24 24" fill={i < rating ? "#C9A84C" : "rgba(201,168,76,0.2)"}>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="review-card shrink-0 w-[280px] sm:w-[320px] p-5 mx-2.5">
      {/* Header: avatar + name */}
      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold text-black shrink-0"
          style={{ background: review.avatarColor }}
        >
          {getInitials(review.name)}
        </div>
        <div className="min-w-0">
          <p className="text-cream text-sm font-medium leading-tight truncate">{review.name}</p>
          <p className="text-white/35 text-[11px]">{review.city} · {review.date}</p>
        </div>
      </div>

      <StarRow rating={review.rating} />

      <p className="text-white/65 text-[12px] leading-relaxed mb-3 line-clamp-3">
        &ldquo;{review.text}&rdquo;
      </p>

      <p className="text-gold/50 text-[10px] tracking-wide uppercase truncate">
        ✦ {review.perfume}
      </p>
    </div>
  );
}

export default function ReviewsCarousel() {
  const row1 = REVIEWS.slice(0, 10);
  const row2 = REVIEWS.slice(10, 20);

  // Duplicate for seamless loop
  const track1 = [...row1, ...row1];
  const track2 = [...row2, ...row2];

  return (
    <div className="reviews-carousel-wrap">
      {/* Row 1 — scrolls left */}
      <div className="reviews-row-mask">
        <div className="reviews-track reviews-track--left">
          {track1.map((r, i) => (
            <ReviewCard key={`r1-${i}`} review={r} />
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="reviews-row-mask mt-4">
        <div className="reviews-track reviews-track--right">
          {track2.map((r, i) => (
            <ReviewCard key={`r2-${i}`} review={r} />
          ))}
        </div>
      </div>
    </div>
  );
}
