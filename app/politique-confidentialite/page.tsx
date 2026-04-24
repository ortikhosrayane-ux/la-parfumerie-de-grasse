import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de Confidentialité",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <>
      <section className="py-16 bg-black border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-xs tracking-[0.5em] uppercase mb-3">Légal</p>
          <h1 className="font-display text-5xl text-cream font-light">
            Politique de confidentialité
          </h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="space-y-10 text-white/60 text-sm leading-relaxed">

          <p>
            La Parfumerie de Grasse accorde une grande importance à la protection de vos données personnelles. La présente politique décrit comment nous collectons, utilisons et protégeons vos informations.
          </p>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">1. Responsable du traitement</h2>
            <p>La Parfumerie de Grasse — SASU — SIRET 82951444700046 — 806, Avenue des Plans, 06270 Villeneuve-Loubet — vpsdirect0@gmail.com</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">2. Données collectées</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Données d&apos;identification : nom, prénom, adresse email, téléphone</li>
              <li>Données de livraison : adresse postale</li>
              <li>Données de paiement : traitées directement par Stripe (nous ne stockons aucune donnée bancaire)</li>
              <li>Données de navigation : cookies techniques (panier localStorage)</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">3. Finalités du traitement</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Traitement et livraison des commandes</li>
              <li>Service après-vente et support client</li>
              <li>Obligations légales et comptables</li>
              <li>Amélioration de nos services</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">4. Conservation des données</h2>
            <p>Vos données sont conservées pendant la durée nécessaire à l&apos;exécution du contrat et pendant les délais légaux applicables (10 ans pour les documents comptables).</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">5. Partage des données</h2>
            <p>Vos données ne sont partagées qu&apos;avec :</p>
            <ul className="list-disc pl-5 mt-3 space-y-2">
              <li><strong className="text-white/70">Stripe</strong> : traitement sécurisé des paiements</li>
              <li><strong className="text-white/70">Transporteurs</strong> : livraison de vos commandes</li>
            </ul>
            <p className="mt-3">Nous ne vendons ni ne louons vos données à des tiers.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">6. Vos droits (RGPD)</h2>
            <p>Conformément au RGPD, vous disposez des droits suivants :</p>
            <ul className="list-disc pl-5 mt-3 space-y-2">
              <li>Droit d&apos;accès à vos données</li>
              <li>Droit de rectification</li>
              <li>Droit à l&apos;effacement (&quot;droit à l&apos;oubli&quot;)</li>
              <li>Droit à la portabilité</li>
              <li>Droit d&apos;opposition</li>
            </ul>
            <p className="mt-3">
              Pour exercer ces droits : <a href="mailto:vpsdirect0@gmail.com" className="text-gold">vpsdirect0@gmail.com</a>
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">7. Cookies</h2>
            <p>
              Ce site utilise uniquement des cookies techniques (stockage localStorage du panier) et des cookies de la plateforme Stripe lors du paiement. Aucun cookie publicitaire ou de tracking n&apos;est utilisé.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">8. Sécurité</h2>
            <p>Nous mettons en œuvre des mesures de sécurité appropriées (HTTPS, Stripe PCI-DSS) pour protéger vos données contre tout accès non autorisé, modification, divulgation ou destruction.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">9. Contact</h2>
            <p>Pour toute question relative à vos données personnelles : <a href="mailto:vpsdirect0@gmail.com" className="text-gold">vpsdirect0@gmail.com</a></p>
          </div>

          <p className="text-white/25 text-xs">Dernière mise à jour : Avril 2026</p>
        </div>
      </section>
    </>
  );
}
