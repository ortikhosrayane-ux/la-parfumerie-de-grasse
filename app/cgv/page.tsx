import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions Générales de Vente",
};

export default function CGVPage() {
  return (
    <>
      <section className="py-16 bg-black border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-xs tracking-[0.5em] uppercase mb-3">Légal</p>
          <h1 className="font-display text-5xl text-cream font-light">
            Conditions Générales de Vente
          </h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="space-y-10 text-white/60 text-sm leading-relaxed">

          <div className="bg-gold/5 border border-gold/20 p-5 text-sm">
            <p className="text-gold font-medium mb-1">Mise à jour : Avril 2026</p>
            <p>Les présentes CGV régissent les ventes effectuées sur le site La Parfumerie de Grasse (vpsdirect0@gmail.com).</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">Art. 1 — Identification du vendeur</h2>
            <p>La Parfumerie de Grasse — SASU — SIRET 82951444700046 — 806, Avenue des Plans, 06270 Villeneuve-Loubet. Contact : vpsdirect0@gmail.com | 06 64 04 51 45.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">Art. 2 — Nature des produits</h2>
            <p>
              La Parfumerie de Grasse commercialise des parfums génériques <strong className="text-white/80">inspirés</strong> de fragrances de grandes marques. Ces parfums sont des créations originales aux notes olfactives similaires. Ils ne sont pas fabriqués ni commercialisés par les marques mentionnées à titre de référence.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">Art. 3 — Prix</h2>
            <p>
              Tous nos parfums sont vendus au <strong className="text-white/80">prix unique de 28 € TTC</strong> le flacon vaporisateur de 100 ml. Les prix sont indiqués en euros toutes taxes comprises. La Parfumerie de Grasse se réserve le droit de modifier ses prix à tout moment, étant précisé que les produits seront facturés au prix en vigueur au moment de la validation de la commande.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">Art. 4 — Commande</h2>
            <p>La commande est considérée comme définitive après paiement intégral via la plateforme Stripe. Un email de confirmation est envoyé au client après validation du paiement.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">Art. 5 — Frais de livraison</h2>
            <div className="bg-stone-950 border border-white/10 p-5 mt-3 space-y-2">
              <div className="flex justify-between text-white/70">
                <span>Commande inférieure à 140 € (moins de 5 flacons)</span>
                <span className="text-gold">10 €</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Commande à partir de 140 € (5 flacons et plus)</span>
                <span className="text-gold">Gratuit</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">Art. 6 — Offre fidélité</h2>
            <p>Pour chaque tranche de 10 flacons commandés, La Parfumerie de Grasse offre 1 flacon supplémentaire au choix du client. Cette offre s&apos;applique automatiquement (11ᵉ, 22ᵉ, 33ᵉ flacon, etc.).</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">Art. 7 — Livraison</h2>
            <p>Les commandes sont expédiées sous 1 à 3 jours ouvrés suivant la confirmation de paiement. La livraison s&apos;effectue en France métropolitaine, Belgique, Suisse, Luxembourg et Monaco. Le délai de livraison estimé est de 3 à 5 jours ouvrés.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">Art. 8 — Droit de rétractation</h2>
            <p>
              Conformément à l&apos;article L221-18 du Code de la consommation, le client dispose d&apos;un délai de <strong className="text-white/80">14 jours</strong> à compter de la réception de sa commande pour exercer son droit de rétractation, sans motif ni pénalité. Le retour du produit se fait aux frais du client sauf si le produit est défectueux.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">Art. 9 — Garantie "Satisfait ou Remboursé"</h2>
            <p>
              La Parfumerie de Grasse s&apos;engage à rembourser intégralement tout client insatisfait ayant retourné le produit dans les <strong className="text-white/80">14 jours</strong> suivant la réception, dans son emballage d&apos;origine et non utilisé (ou à peine ouvert). Pour déclencher la procédure : <a href="mailto:vpsdirect0@gmail.com" className="text-gold">vpsdirect0@gmail.com</a>.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">Art. 10 — Paiement</h2>
            <p>Le paiement s&apos;effectue en ligne par carte bancaire (Visa, Mastercard, Amex) via la plateforme sécurisée Stripe. La Parfumerie de Grasse ne stocke aucune donnée bancaire.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">Art. 11 — Litiges</h2>
            <p>
              En cas de litige, le client s&apos;adressera en priorité à La Parfumerie de Grasse pour tenter une résolution amiable. À défaut, les tribunaux français seront compétents. Le droit applicable est le droit français.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}
