"use client";

import { useState, useMemo } from "react";
import { Search, ChevronDown, Plus, Minus } from "lucide-react";
import Link from "next/link";

const FAQ_ITEMS = [
  {
    id: 1,
    category: "Produits",
    q: "Quelle est la différence entre vos parfums et les originaux ?",
    a: "Nos parfums sont des créations inspirées des grandes fragrances iconiques. Ils partagent la même structure olfactive — notes de tête, de cœur et de fond — et utilisent des matières premières de qualité, mais ils ne sont pas fabriqués par les maisons de couture originales. Résultat : une fragrance très proche, à un prix 80% inférieur.",
  },
  {
    id: 2,
    category: "Produits",
    q: "Quelle est la contenance et quelle est la tenue du parfum ?",
    a: "Tous nos flacons sont des vaporisateurs de 100 ml. La tenue varie selon les fragrances et les peaux, mais en moyenne nos parfums tiennent 6 à 10 heures. Certaines fragrances orientales peuvent tenir toute la journée.",
  },
  {
    id: 3,
    category: "Produits",
    q: "Vos parfums contiennent-ils des substances allergènes ?",
    a: "Nos parfums sont fabriqués en France conformément à la réglementation IFRA et aux directives européennes. La liste complète des ingrédients et allergènes potentiels est disponible sur chaque fiche produit. Si vous avez une peau sensible, nous vous conseillons de tester sur une petite zone avant usage.",
  },
  {
    id: 4,
    category: "Commande",
    q: "Comment passer une commande ?",
    a: "Parcourez notre boutique, ajoutez les parfums souhaités à votre panier, puis suivez les étapes de paiement. Nous acceptons les cartes bancaires (Visa, Mastercard, American Express) et PayPal via notre partenaire Stripe.",
  },
  {
    id: 5,
    category: "Commande",
    q: "Puis-je modifier ou annuler ma commande après paiement ?",
    a: "Si votre commande n'a pas encore été préparée, contactez-nous immédiatement au 06 64 04 51 45 ou par email. En dehors de ces cas, les commandes en cours d'expédition ne peuvent plus être modifiées.",
  },
  {
    id: 6,
    category: "Commande",
    q: "Comment utiliser un code promo ?",
    a: "Ajoutez vos articles au panier, puis saisissez votre code promotionnel dans le champ prévu à cet effet sur la page panier avant de passer à la caisse. Les codes disponibles : BIENVENUE (livraison offerte), VPS10 (-10% sur votre commande), FIDELE (1 flacon offert pour 10 achetés).",
  },
  {
    id: 7,
    category: "Livraison",
    q: "Quels sont les délais et frais de livraison ?",
    a: "La livraison standard est à 4,90 € et prend 3 à 5 jours ouvrés. La livraison est offerte à partir de 5 flacons (140 €). Nous expédions depuis Villeneuve-Loubet (06) via Colissimo/La Poste.",
  },
  {
    id: 8,
    category: "Livraison",
    q: "Livrez-vous à l'international ?",
    a: "Actuellement nous livrons en France métropolitaine et dans les DOM. Pour les livraisons en Corse et dans les DOM, comptez 5 à 7 jours ouvrés. L'international est en cours de déploiement.",
  },
  {
    id: 9,
    category: "Retours",
    q: "Puis-je retourner un parfum ?",
    a: "Oui ! Nous offrons une garantie satisfait ou remboursé sous 14 jours. Le parfum doit être retourné dans son état d'origine (flacon non ouvert ou très peu utilisé). Contactez-nous d'abord pour obtenir le numéro de retour, et nous organisons le remboursement intégral sous 5 jours ouvrés.",
  },
  {
    id: 10,
    category: "Retours",
    q: "Que faire si je reçois un produit endommagé ?",
    a: "Prenez des photos immédiatement et contactez-nous dans les 48h suivant la réception (06 64 04 51 45 ou vpsdirect0@gmail.com). Nous vous envoyons un remplacement sans frais supplémentaires.",
  },
];

const CATEGORIES = ["Tous", ...Array.from(new Set(FAQ_ITEMS.map(f => f.category)))];

export default function FaqContent() {
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filtered = useMemo(() => {
    return FAQ_ITEMS.filter(item => {
      const matchCat = activeCategory === "Tous" || item.category === activeCategory;
      const q = search.toLowerCase();
      const matchSearch = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [search, activeCategory]);

  function toggle(id: number) {
    setOpenId(prev => prev === id ? null : id);
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-stone-950/40 border-b border-white/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">Support</p>
          <h1 className="font-display text-5xl text-cream font-light mb-4">
            Questions fréquentes
          </h1>
          <p className="text-white/40 mb-10">
            Tout ce que vous devez savoir sur nos parfums et notre service
          </p>

          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              value={search}
              onChange={e => { setSearch(e.target.value); setActiveCategory("Tous"); }}
              placeholder="Rechercher une question…"
              className="w-full bg-black/40 border border-white/10 pl-11 pr-4 py-3.5 text-sm text-cream placeholder-white/25 outline-none search-glow"
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 max-w-3xl mx-auto px-6">

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setSearch(""); }}
              className={`px-4 py-1.5 text-xs tracking-wider uppercase border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-gold text-black border-gold"
                  : "border-white/12 text-white/45 hover:border-gold/40 hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ items */}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-white/30 text-lg mb-2">Aucun résultat</p>
            <p className="text-white/20 text-sm">Essayez un autre terme ou{" "}
              <Link href="/contact" className="text-gold/60 hover:text-gold transition-colors">contactez-nous</Link>
            </p>
          </div>
        )}

        <div className="space-y-3">
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`border transition-colors duration-200 overflow-hidden ${
                  isOpen ? "border-gold/25 bg-black/30" : "border-white/8 bg-black/15 hover:border-white/15"
                }`}
              >
                <button
                  onClick={() => toggle(item.id)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className={`text-sm font-medium leading-snug transition-colors duration-200 ${isOpen ? "text-gold" : "text-cream"}`}>
                    {item.q}
                  </span>
                  <span className="shrink-0 text-gold/60">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                {/* Accordion body — CSS height transition */}
                <div
                  className="faq-body"
                  style={{
                    maxHeight: isOpen ? "500px" : "0px",
                    opacity: isOpen ? 1 : 0,
                    overflow: "hidden",
                    transition: "max-height 0.38s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.25s ease",
                  }}
                >
                  <div className="px-6 pb-5 border-t border-white/5">
                    <p className="text-white/55 text-sm leading-relaxed pt-4">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-stone-950/60 border border-white/8 p-10">
          <p className="text-white/40 text-sm mb-2">Vous n&apos;avez pas trouvé votre réponse ?</p>
          <p className="text-cream font-display text-xl mb-5 font-light">
            Nous sommes là pour vous aider
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:0664045145"
              className="flex items-center justify-center gap-2 border border-white/20 text-white px-6 py-3 text-sm hover:border-gold/50 hover:text-gold transition-all duration-200"
            >
              📞 06 64 04 51 45
            </a>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 bg-gold text-black px-6 py-3 text-sm font-medium hover:bg-gold-light transition-colors duration-200"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
