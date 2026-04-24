import type { Metadata } from "next";
import Link from "next/link";
import AnimatedCounter from "@/app/components/AnimatedCounter";
import SectionSeparator from "@/app/components/SectionSeparator";
import { produits } from "@/lib/products";

export const metadata: Metadata = {
  title: "Notre Histoire — Parfumerie de Grasse | La Parfumerie de Grasse",
  description: "Découvrez l'histoire de La Parfumerie de Grasse, notre savoir-faire grassois et notre engagement pour des parfums de qualité accessibles à tous.",
  alternates: { canonical: "https://vpsdirect.fr/a-propos" },
  openGraph: { title: "Notre Histoire | La Parfumerie de Grasse", description: "Notre histoire, nos valeurs, notre engagement — à Grasse.", url: "https://vpsdirect.fr/a-propos" },
};

export default function AProposPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-stone-950/40 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,168,76,0.08)_0%,transparent_60%)] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4 reveal">Notre histoire</p>
          <h1 className="font-display text-5xl md:text-6xl text-cream font-light mb-6 reveal">
            Née à deux pas<br />
            <span className="text-gradient-gold">de Grasse</span>
          </h1>
          <p className="text-white/50 text-lg leading-relaxed max-w-2xl mx-auto reveal">
            La Parfumerie de Grasse est une entreprise française fondée à Villeneuve-Loubet, à quelques kilomètres
            seulement de Grasse — berceau mondial de la parfumerie depuis le XVIe siècle.
          </p>
        </div>
      </section>

      {/* Histoire de Grasse */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="reveal">
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">L&apos;héritage</p>
            <h2 className="font-display text-3xl text-cream font-light mb-6">
              Grasse, capitale mondiale du parfum
            </h2>
            <div className="space-y-4 text-white/55 text-sm leading-relaxed">
              <p>
                Depuis le XVIe siècle, Grasse cultive une relation unique avec les fleurs et les
                fragrances. Cette ville de 50 000 habitants produit plus des deux tiers des matières
                premières naturelles utilisées dans la haute parfumerie mondiale.
              </p>
              <p>
                C&apos;est dans cet environnement exceptionnel — roses de mai, jasmins, lavande,
                mimosa — que se sont développées les techniques de macération, d&apos;enfleurage
                et de distillation qui font la réputation mondiale de la parfumerie française.
              </p>
              <p>
                La Parfumerie de Grasse s&apos;inscrit dans cette tradition en proposant des parfums inspirés
                des plus grandes fragrances, fabriqués avec le même soin et la même exigence
                qualitative — à un prix accessible au plus grand nombre.
              </p>
            </div>
          </div>

          {/* Visual block */}
          <div className="reveal">
            <div className="bg-gradient-to-br from-amber-950/40 via-stone-900 to-slate-950 border border-white/8 p-10 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(201,168,76,0.06)_0%,transparent_70%)]" />
              <div className="relative">
                <p className="font-display text-8xl text-gold/20 font-bold leading-none mb-2">VI</p>
                <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">XVIe siècle</p>
                <p className="text-cream font-display text-xl font-light mb-2">
                  L&apos;art de la parfumerie
                </p>
                <p className="text-white/40 text-sm">à Grasse depuis 500 ans</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionSeparator />

      {/* Nos valeurs */}
      <section className="py-20 bg-stone-950/30 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14 reveal">
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">Nos engagements</p>
            <h2 className="font-display text-4xl text-cream font-light title-reveal-line inline-block">
              Ce qui nous définit
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 reveal-stagger">
            {[
              {
                icon: "◈",
                titre: "Accessibilité",
                desc: "Nous croyons que la beauté olfactive ne devrait pas être réservée à une élite. Notre prix unique de 28 € permet à chacun de profiter de fragrances d'exception.",
              },
              {
                icon: "◆",
                titre: "Qualité sans compromis",
                desc: "Chaque parfum est formulé avec des matières premières sélectionnées. Nos formules respectent les normes IFRA les plus strictes pour votre sécurité.",
              },
              {
                icon: "◇",
                titre: "Transparence totale",
                desc: "Nous sommes clairs sur ce que nous vendons : des parfums inspirés, pas des contrefaçons. Chaque fiche produit indique la fragrance d'inspiration.",
              },
              {
                icon: "◉",
                titre: "Service client humain",
                desc: "Une équipe réelle, basée en France, joignable par téléphone et email. Pas de chatbot, pas de réponse automatique — des personnes qui s'engagent.",
              },
              {
                icon: "◈",
                titre: "Satisfaction garantie",
                desc: "14 jours pour changer d'avis, sans question. Si vous n'êtes pas satisfait de votre parfum, nous vous remboursons intégralement.",
              },
              {
                icon: "◆",
                titre: "Made in France",
                desc: "Nos parfums sont formulés et conditionnés en France, dans le respect des traditions parfumières françaises qui ont fait la réputation mondiale du secteur.",
              },
            ].map((v) => (
              <div key={v.titre} className="bg-black/20 border border-white/6 p-8 hover:border-gold/20 transition-colors duration-300 group">
                <p className="text-gold/40 text-3xl mb-5 group-hover:text-gold/70 transition-colors duration-300">{v.icon}</p>
                <h3 className="font-display text-lg text-cream mb-3">{v.titre}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionSeparator />

      {/* Chiffres clés */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">En chiffres</p>
          <h2 className="font-display text-4xl text-cream font-light title-reveal-line inline-block">
            La Parfumerie de Grasse aujourd&apos;hui
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 reveal-stagger">
          {[
            { val: produits.length, suf: "+", label: "Parfums au catalogue", prefix: "" },
            { val: 2847,  suf: "+", label: "Clients satisfaits",   prefix: "" },
            { val: 28,    suf: " €", label: "Prix unique TTC",      prefix: "" },
            { val: 80,    suf: "%", label: "D&apos;économie vs l&apos;original", prefix: "-" },
          ].map((item) => (
            <div key={item.label} className="text-center border border-white/6 bg-black/20 p-8">
              <p className="font-display font-semibold text-gradient-gold leading-none mb-3"
                 style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                <AnimatedCounter
                  value={item.val}
                  prefix={item.prefix}
                  suffix={item.suf}
                  duration={1400}
                />
              </p>
              <p className="text-white/38 text-xs tracking-wide uppercase"
                 dangerouslySetInnerHTML={{ __html: item.label }} />
            </div>
          ))}
        </div>
      </section>

      <SectionSeparator />

      {/* CTA */}
      <section className="py-20 bg-stone-950/30 border-y border-white/5">
        <div className="max-w-2xl mx-auto px-6 text-center reveal">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">Rejoignez-nous</p>
          <h2 className="font-display text-4xl text-cream font-light mb-6">
            Découvrez notre collection
          </h2>
          <p className="text-white/40 mb-8 leading-relaxed">
            Plus de {produits.length} fragrances inspirées des plus grandes maisons.
            Un seul prix. Une seule promesse : vous satisfaire.
          </p>
          <Link
            href="/boutique"
            className="btn-cta-glow btn-ripple relative overflow-hidden inline-block bg-gold text-black px-10 py-4 text-sm tracking-[0.3em] uppercase font-semibold hover:bg-gold-light transition-colors duration-200"
          >
            Explorer la boutique
          </Link>
        </div>
      </section>
    </>
  );
}
