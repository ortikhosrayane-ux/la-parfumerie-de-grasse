import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/app/components/ProductCard";
import ParticlesBackground from "@/app/components/ParticlesBackground";
import SectionSeparator from "@/app/components/SectionSeparator";
import AnimatedCounter from "@/app/components/AnimatedCounter";
import ReviewsCarousel from "@/app/components/ReviewsCarousel";
import { produits } from "@/lib/products";
import { ShieldCheck, Package, MapPin } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "La Parfumerie de Grasse | Parfums de Grandes Marques à -80% — Grasse, France",
  description:
    "Découvrez 70+ parfums inspirés des plus grandes maisons, fabriqués à Grasse. Flacon 100ml à 28€ TTC. Livraison gratuite dès 140€. Satisfait ou remboursé.",
  alternates: { canonical: "https://vpsdirect.fr" },
  openGraph: {
    title: "La Parfumerie de Grasse | Parfums de Grandes Marques à -80%",
    description: "70+ parfums inspirés · 100ml · 28€ · Fabriqués à Grasse · Livraison gratuite dès 5 flacons",
    type: "website",
    url: "https://vpsdirect.fr",
  },
};

export default function HomePage() {
  const bestsellers = produits.filter((p) =>
    ["41", "99", "173", "63", "145", "02"].includes(p.ref)
  );

  return (
    <>
      {/* ══════════════════════════════════════════
          HERO — cinématique
      ══════════════════════════════════════════ */}
      <section className="relative h-screen min-h-[620px] flex items-center justify-center overflow-hidden">
        {/* Ken Burns image */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="ken-burns absolute inset-0">
            <Image
              src="/hero.png"
              alt="La Parfumerie de Grasse — Parfums de luxe inspirés des grandes marques"
              fill
              priority
              quality={90}
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/85 z-[1]" />

        {/* Animated gold halo */}
        <div className="hero-halo z-[2]" aria-hidden="true" />

        {/* Particles */}
        <div className="absolute inset-0 z-[3]">
          <ParticlesBackground />
        </div>

        {/* Cinematic content */}
        <div className="relative z-[10] text-center px-6 max-w-4xl mx-auto">
          {/* Brand pill — slides from top */}
          <div className="hero-pill inline-flex items-center gap-2 border border-gold/40 bg-black/40 backdrop-blur px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 bg-gold rounded-full animate-soft-pulse" />
            <span className="text-gold text-[11px] tracking-[0.4em] uppercase font-medium">
              Satisfait ou Remboursé
            </span>
            <span className="w-1.5 h-1.5 bg-gold rounded-full animate-soft-pulse" />
          </div>

          {/* "Parfums de" — blur reveal */}
          <div className="hero-line-1">
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-light leading-none mb-1">
              Parfums de Grandes
            </h1>
          </div>

          {/* "Marques" — flash puis gradient animé */}
          <div className="hero-line-2 mb-4">
            <span className="hero-word-flash font-display text-5xl md:text-7xl lg:text-8xl font-semibold not-italic leading-none text-gradient-gold">
              Marques
            </span>
          </div>

          {/* "-80%" — bounce scale */}
          <div className="hero-price mb-4">
            <span className="font-display text-3xl md:text-5xl text-gold font-bold">
              à -80%
            </span>
          </div>

          {/* Sous-texte */}
          <div className="hero-sub">
            <p className="text-white/70 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-2">
              Flacon vaporisateur 100 ml — Prix unique{" "}
              <strong className="text-white">28 €</strong> TTC
            </p>
            <p className="text-white/40 text-sm mb-10">
              Inspirés des plus grandes maisons · Fabriqués en France
            </p>
          </div>

          {/* Boutons */}
          <div className="hero-btns flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/boutique"
              className="btn-cta-glow btn-ripple relative overflow-hidden bg-gold text-black px-10 py-4 text-sm tracking-[0.3em] uppercase font-semibold hover:bg-gold-light transition-all duration-300"
            >
              Découvrir la collection
            </Link>
            <Link
              href="/boutique?genre=nouveautes"
              className="btn-slide-fill relative overflow-hidden border border-white/30 text-white px-10 py-4 text-sm tracking-[0.3em] uppercase font-medium backdrop-blur-sm bg-white/5 hover:border-gold/60"
            >
              Nos nouveautés
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-[10]">
          <span className="text-white/40 text-[9px] tracking-[0.4em] uppercase">
            Défiler
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-gold/60 to-transparent animate-pulse" />
        </div>

        {/* Brume / fumée en bas du hero */}
        <div className="hero-brume z-[5]" aria-hidden="true" />
      </section>

      {/* ══════════════════════════════════════════
          BANDEAU PRIX
      ══════════════════════════════════════════ */}
      <div className="bg-gold text-black py-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-2 text-center relative z-10">
          <span className="font-display font-bold text-xl">28 €</span>
          <span className="text-black/70 text-sm">le flacon 100 ml vaporisateur</span>
          <span className="text-black/40 mx-2 hidden sm:inline">·</span>
          <span className="text-sm font-medium">Satisfait ou Remboursé</span>
          <span className="text-black/40 mx-2 hidden sm:inline">·</span>
          <span className="text-sm">Livraison offerte dès 5 flacons (140€)</span>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          CHIFFRES CLÉS — compteurs animés
      ══════════════════════════════════════════ */}
      <section className="py-16 bg-stone-950/40 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              { val: produits.length, suf: "+", label: "Parfums disponibles", prefix: "" },
              { val: 28, suf: " €", label: "Prix unique TTC", prefix: "" },
              { val: 80, suf: "%", label: "D'économie vs l'original", prefix: "-" },
            ].map((item) => (
              <div key={item.label} className="reveal">
                <p className="font-display font-semibold text-gold leading-none mb-2"
                   style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                  <AnimatedCounter
                    value={item.val}
                    prefix={item.prefix}
                    suffix={item.suf}
                    duration={1400}
                    className="text-gradient-gold"
                  />
                </p>
                <p className="text-white/40 text-xs tracking-wide uppercase">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionSeparator />

      {/* ══════════════════════════════════════════
          ENGAGEMENTS
      ══════════════════════════════════════════ */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">
            Nos engagements
          </p>
          <h2 className="font-display text-4xl text-cream font-light title-reveal-line inline-block">
            Pourquoi choisir La Parfumerie de Grasse ?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal-stagger">
          {[
            {
              icon: <Package size={28} className="text-gold" />,
              titre: "Prix unique 28 €",
              desc: "Tous nos flacons vaporisateurs 100 ml sont au même prix, quelle que soit la fragrance choisie.",
            },
            {
              icon: (
                <svg className="text-gold" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
                  <path d="M8 12l3 3 5-5"/>
                </svg>
              ),
              titre: "Satisfait ou Remboursé",
              desc: "Pas convaincu ? Retournez votre commande sous 14 jours et soyez intégralement remboursé.",
            },
            {
              icon: <ShieldCheck size={28} className="text-gold" />,
              titre: "Qualité garantie",
              desc: "Des parfums aux matières premières de qualité, inspirés des fragrances emblématiques des grandes maisons.",
            },
            {
              icon: <MapPin size={28} className="text-gold" />,
              titre: "Basé à Villeneuve-Loubet",
              desc: "Entreprise française, proche de Grasse — berceau mondial de la parfumerie. Commande et livraison rapide.",
            },
          ].map((item) => (
            <div
              key={item.titre}
              className="bg-stone-950 border border-white/8 p-8 hover:border-gold/30 transition-colors duration-300 group"
            >
              <div className="mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">
                {item.icon}
              </div>
              <h3 className="font-display text-lg text-cream mb-3">{item.titre}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <SectionSeparator />

      {/* ══════════════════════════════════════════
          BESTSELLERS
      ══════════════════════════════════════════ */}
      <section className="py-20 bg-stone-950/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 reveal">
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">
              Les plus populaires
            </p>
            <h2 className="font-display text-4xl text-cream font-light title-reveal-line inline-block">
              Nos Best-sellers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestsellers.map((p, i) => (
              <div
                key={p.ref}
                className="flip-in"
                style={{ animationDelay: `${i * 130}ms` }}
              >
                <ProductCard product={p} isBestseller />
              </div>
            ))}
          </div>

          <div className="text-center mt-12 reveal">
            <Link
              href="/boutique"
              className="btn-slide-fill relative overflow-hidden inline-block border border-gold/50 text-gold px-12 py-4 text-sm tracking-[0.3em] uppercase hover:text-black transition-all duration-300"
            >
              Voir les {produits.length} parfums
            </Link>
          </div>
        </div>
      </section>

      <SectionSeparator />

      {/* ══════════════════════════════════════════
          PROGRAMME FIDÉLITÉ — 3 tiers
      ══════════════════════════════════════════ */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">Programme fidélité</p>
          <h2 className="font-display text-4xl text-cream font-light title-reveal-line inline-block">
            Plus vous achetez, plus vous gagnez
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 reveal-stagger">
          {[
            {
              tier: "Bronze",
              icon: "🥉",
              color: "from-amber-900/30 to-stone-950",
              border: "border-amber-800/30",
              accent: "#CD7F32",
              threshold: "Dès le 1er achat",
              perks: ["Prix unique 28 €", "Livraison offerte dès 5 flacons", "Satisfait ou Remboursé 14j"],
            },
            {
              tier: "Argent",
              icon: "🥈",
              color: "from-slate-700/30 to-stone-950",
              border: "border-slate-500/35",
              accent: "#C0C0C0",
              threshold: "À partir de 5 flacons",
              perks: ["Tous les avantages Bronze", "Code VPS10 : -10% permanent", "Accès aux nouveautés en avant-première"],
              featured: true,
            },
            {
              tier: "Or",
              icon: "🥇",
              color: "from-amber-700/30 to-stone-950",
              border: "border-gold/35",
              accent: "#C9A84C",
              threshold: "À partir de 10 flacons",
              perks: ["Tous les avantages Argent", "1 flacon gratuit au choix", "Livraison offerte à vie", "Service client prioritaire"],
            },
          ].map((tier) => (
            <div
              key={tier.tier}
              className={`relative bg-gradient-to-b ${tier.color} border ${tier.border} p-8 text-center ${
                tier.featured ? "ring-1 ring-white/10" : ""
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-black text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-0.5">
                  Populaire
                </div>
              )}
              <p className="text-4xl mb-3">{tier.icon}</p>
              <h3 className="font-display text-2xl mb-1" style={{ color: tier.accent }}>{tier.tier}</h3>
              <p className="text-white/35 text-xs tracking-wide uppercase mb-6">{tier.threshold}</p>
              <ul className="space-y-2.5 text-left">
                {tier.perks.map(perk => (
                  <li key={perk} className="flex items-start gap-2 text-sm text-white/55">
                    <span style={{ color: tier.accent }} className="shrink-0 mt-0.5">✓</span>
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <SectionSeparator />

      {/* ══════════════════════════════════════════
          FLACON GRATUIT
      ══════════════════════════════════════════ */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="reveal bg-gradient-to-r from-stone-950 via-amber-950/20 to-stone-950 border border-gold/20 p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,76,0.04)_0%,transparent_70%)] pointer-events-none" />

          <div className="text-5xl mb-5">🎁</div>
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">Offre fidélité</p>
          <h2 className="font-display text-3xl md:text-4xl text-cream font-light mb-4">
            1 flacon offert tous les 10 achetés
          </h2>
          <p className="text-white/50 max-w-xl mx-auto mb-8 leading-relaxed">
            Pour chaque tranche de 10 flacons commandés, nous vous offrons{" "}
            <strong className="text-white">1 flacon supplémentaire au choix</strong>.
            Cette offre s&apos;applique automatiquement dans votre panier.
          </p>
          <Link
            href="/boutique"
            className="btn-cta-glow btn-ripple relative overflow-hidden inline-block bg-gold text-black px-10 py-4 text-sm tracking-[0.3em] uppercase font-semibold hover:bg-gold-light transition-colors duration-200"
          >
            Composer ma commande
          </Link>
        </div>
      </section>

      <SectionSeparator />

      {/* ══════════════════════════════════════════
          WALL OF LOVE — carousel infini + compteurs
      ══════════════════════════════════════════ */}
      <section className="py-20 bg-stone-950/30 overflow-hidden">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <div className="text-center reveal">
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">Témoignages</p>
            <h2 className="font-display text-4xl text-cream font-light title-reveal-line inline-block mb-4">
              Ils adorent La Parfumerie de Grasse
            </h2>
            <p className="text-white/40 text-sm max-w-lg mx-auto">
              Des milliers de clients satisfaits nous font confiance chaque mois
            </p>
          </div>

          {/* Global counters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 reveal-stagger">
            {[
              { val: 2847, suf: "+", label: "Clients satisfaits",   prefix: "" },
              { val: 12500, suf: "+", label: "Flacons livrés",      prefix: "" },
              { val: 4.9,  suf: "/5", label: "Note moyenne",        prefix: "" },
              { val: 98,   suf: "%", label: "Taux de satisfaction", prefix: "" },
            ].map((item) => (
              <div key={item.label} className="text-center bg-black/30 border border-white/6 py-6 px-4">
                <p className="font-display font-semibold leading-none mb-2 text-gradient-gold"
                   style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)" }}>
                  <AnimatedCounter
                    value={item.val}
                    prefix={item.prefix}
                    suffix={item.suf}
                    duration={1600}
                    decimals={item.val === 4.9 ? 1 : 0}
                  />
                </p>
                <p className="text-white/40 text-[11px] tracking-wide uppercase">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel */}
        <ReviewsCarousel />
      </section>

      <SectionSeparator />

      {/* ══════════════════════════════════════════
          NOUVEAUTÉS
      ══════════════════════════════════════════ */}
      <section className="pb-20 pt-16 max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-10 reveal">
          <div>
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-2">Dernières arrivées</p>
            <h2 className="font-display text-3xl text-cream font-light title-reveal-line inline-block">
              Nouveautés
            </h2>
          </div>
          <Link
            href="/boutique?genre=nouveautes"
            className="text-gold/60 hover:text-gold text-sm tracking-wide transition-colors"
          >
            Voir tout →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal-stagger">
          {produits.filter((p) => p.nouveaute).map((p) => (
            <ProductCard key={p.ref} product={p} />
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CONTACT RAPIDE
      ══════════════════════════════════════════ */}
      <section className="bg-stone-950 border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 reveal">
          <div>
            <h3 className="font-display text-2xl text-cream font-light mb-2">
              Une question ? Un conseil ?
            </h3>
            <p className="text-white/40 text-sm">
              Notre équipe est disponible par téléphone et email pour vous aider à
              choisir votre parfum idéal.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="tel:0664045145"
              className="flex items-center justify-center gap-2 border border-white/20 text-white px-6 py-3 text-sm tracking-wide hover:border-gold/50 hover:text-gold transition-all duration-200"
            >
              📞 06 64 04 51 45
            </a>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 bg-gold text-black px-6 py-3 text-sm tracking-[0.2em] uppercase font-medium hover:bg-gold-light transition-colors duration-200"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
