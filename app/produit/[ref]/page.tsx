import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { produits, getProduitByRef, getSuggestions } from "@/lib/products";
import ProductCard from "@/app/components/ProductCard";
import AddToCartButton from "@/app/components/AddToCartButton";
import ProductFlacon from "@/app/components/ProductFlacon";
import OlfactivePyramid from "@/app/components/OlfactivePyramid";
import StockIndicator from "@/app/components/StockIndicator";
import ProductReviews from "@/app/components/ProductReviews";
import { getProductRatings } from "@/lib/reviews";
import JsonLd from "@/app/components/JsonLd";

interface Props {
  params: Promise<{ ref: string }>;
}

export async function generateStaticParams() {
  return produits.map((p) => ({ ref: p.ref }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ref } = await params;
  const product = getProduitByRef(ref);
  if (!product) return {};
  return {
    title: `${product.nom} — Inspiré de ${product.marque}`,
    description: `${product.description} Flacon vaporisateur 100 ml à 28 €.`,
  };
}

export default async function ProduitPage({ params }: Props) {
  const { ref } = await params;
  const product = getProduitByRef(ref);
  if (!product) notFound();

  const suggestions = getSuggestions(product, 4);
  const ratings = getProductRatings(product.ref);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.nom,
    "description": product.description,
    "brand": { "@type": "Brand", "name": "VPS DIRECT" },
    "offers": {
      "@type": "Offer",
      "price": "28.00",
      "priceCurrency": "EUR",
      "availability": "https://schema.org/InStock",
      "seller": { "@type": "Organization", "name": "VPS DIRECT" },
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": ratings.average.toFixed(1),
      "reviewCount": ratings.count,
    },
  };

  const genreLabel =
    product.genre === "homme"
      ? "Parfum Homme"
      : product.genre === "femme"
        ? "Parfum Femme"
        : "Parfum Mixte";

  const pyramidRows = [
    { label: "Notes de fond",  notes: product.notes.fond,  color: "text-purple-300/60", delay: 0   },
    { label: "Notes de cœur", notes: product.notes.coeur, color: "text-rose-300/70",   delay: 400 },
    { label: "Notes de tête",  notes: product.notes.tete,  color: "text-amber-300/70",  delay: 800 },
  ];

  return (
    <>
      <JsonLd data={productJsonLd} />
      {/* Breadcrumb */}
      <nav className="max-w-7xl mx-auto px-6 pt-6 pb-2">
        <ol className="flex items-center gap-2 text-xs text-white/30">
          <li><Link href="/" className="hover:text-gold transition-colors">Accueil</Link></li>
          <li className="text-white/15">/</li>
          <li><Link href="/boutique" className="hover:text-gold transition-colors">Boutique</Link></li>
          <li className="text-white/15">/</li>
          <li className="text-white/50">{product.nom}</li>
        </ol>
      </nav>

      {/* Product detail */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">

          {/* ── Visual column ── */}
          <div className="flex flex-col gap-4">
            {/* Interactive 3D flacon */}
            <ProductFlacon
              genre={product.genre}
              productRef={product.ref}
              isNew={product.nouveaute}
              size={200}
            />

            {/* Badges strip */}
            {(product.nouveaute || product.stockLimite) && (
              <div className="flex gap-2">
                {product.nouveaute && (
                  <span className="bg-gold text-black text-xs font-bold tracking-widest uppercase px-3 py-1">
                    NEW
                  </span>
                )}
                {product.stockLimite && (
                  <span className="bg-white/10 border border-white/20 text-white/70 text-xs uppercase tracking-wider px-3 py-1">
                    Stock limité
                  </span>
                )}
              </div>
            )}

            {/* Guarantee strip */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: "✓", label: "Satisfait ou Remboursé" },
                { icon: "🚚", label: "Livraison rapide" },
                { icon: "🔒", label: "Paiement sécurisé" },
              ].map((item) => (
                <div key={item.label} className="bg-stone-950 border border-white/8 p-3 text-center">
                  <span className="text-lg">{item.icon}</span>
                  <p className="text-white/40 text-[10px] mt-1 leading-snug">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Info column ── */}
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="reveal">
              <p className="text-gold/60 text-[11px] tracking-[0.4em] uppercase mb-2">
                {genreLabel} · Ref. #{product.ref}
              </p>
              <h1 className="font-display text-4xl md:text-5xl text-cream font-light leading-tight mb-1 title-reveal-line">
                {product.nom}
              </h1>
              <p className="text-white/40 text-sm mt-4">
                Inspiré de{" "}
                <span className="text-white/60 italic">{product.marque}</span>
              </p>
            </div>

            {/* Famille + contenance */}
            <div className="flex flex-wrap gap-3 reveal">
              <span className="border border-white/15 text-white/50 text-xs tracking-wider uppercase px-3 py-1">
                {product.famille}
              </span>
              <span className="border border-white/15 text-white/50 text-xs tracking-wider uppercase px-3 py-1">
                {product.contenance}
              </span>
              <span className="border border-white/15 text-white/50 text-xs tracking-wider uppercase px-3 py-1">
                Vaporisateur
              </span>
            </div>

            {/* Prix */}
            <div className="border-y border-white/10 py-5 flex items-center justify-between reveal">
              <div>
                <span className="font-display text-5xl text-gradient-gold font-semibold">
                  {product.prix} €
                </span>
                <span className="text-white/30 text-sm ml-2">TTC</span>
              </div>
              <div className="text-right">
                <p className="text-white/20 text-xs line-through">~140 € (prix original)</p>
                <p className="text-gold/70 text-xs font-medium">-80%</p>
              </div>
            </div>

            {/* Stock indicator */}
            <div className="reveal">
              <StockIndicator productRef={product.ref} stockLimite={product.stockLimite} />
            </div>

            {/* Description */}
            <p className="text-white/60 leading-relaxed reveal">
              {product.description}
            </p>

            {/* Notes olfactives — animées */}
            <div className="reveal">
              <h3 className="text-white/70 text-xs tracking-[0.3em] uppercase mb-5">
                Pyramide olfactive
              </h3>
              <OlfactivePyramid rows={pyramidRows} />
            </div>

            {/* CTA */}
            <div className="reveal">
              <AddToCartButton product={product} />
            </div>

            {/* Reassurance */}
            <div className="reveal bg-stone-950/50 border border-white/8 p-4 text-sm text-white/40 leading-relaxed">
              <p>
                <strong className="text-white/60">Important :</strong> Ce parfum est une création{" "}
                <em>inspirée</em> de <em>{product.marque}</em>. Il ne s&apos;agit pas d&apos;un
                produit original de la marque, mais d&apos;une fragrance générique de qualité aux
                notes similaires.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <div className="max-w-7xl mx-auto px-6">
        <ProductReviews productRef={product.ref} productName={product.nom} />
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-12 border-t border-white/8">
          <h2 className="font-display text-2xl text-cream font-light mb-8 title-reveal-line reveal inline-block">
            Vous aimerez aussi
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal-stagger">
            {suggestions.map((p) => (
              <ProductCard key={p.ref} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
