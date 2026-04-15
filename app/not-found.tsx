import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page introuvable — 404",
};

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 40%, rgba(201,168,76,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="text-center relative">
        {/* Large 404 */}
        <p
          className="font-display font-bold text-gradient-gold select-none mb-6"
          style={{ fontSize: "clamp(6rem, 20vw, 14rem)", lineHeight: 1 }}
        >
          404
        </p>

        <h1 className="font-display text-3xl text-cream font-light mb-4">
          Page introuvable
        </h1>
        <p className="text-white/40 text-sm max-w-sm mx-auto mb-10 leading-relaxed">
          La page que vous cherchez a peut-être été déplacée ou n&apos;existe plus.
          Retournez à l&apos;accueil ou parcourez notre boutique.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="btn-ripple relative overflow-hidden bg-gold text-black px-8 py-3.5 text-sm tracking-[0.3em] uppercase font-semibold hover:bg-gold-light transition-colors duration-200"
          >
            Accueil
          </Link>
          <Link
            href="/boutique"
            className="btn-slide-fill relative overflow-hidden border border-gold/50 text-gold px-8 py-3.5 text-sm tracking-[0.3em] uppercase hover:text-black transition-all duration-300"
          >
            Boutique
          </Link>
        </div>
      </div>
    </section>
  );
}
