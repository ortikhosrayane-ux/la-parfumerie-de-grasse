import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions légales",
};

export default function MentionsLegalesPage() {
  return (
    <>
      <section className="py-16 bg-black border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-xs tracking-[0.5em] uppercase mb-3">Légal</p>
          <h1 className="font-display text-5xl text-cream font-light">Mentions légales</h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16 prose prose-invert prose-gold">
        <div className="space-y-10 text-white/60 text-sm leading-relaxed">

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">1. Éditeur du site</h2>
            <p>Le présent site est édité par :</p>
            <div className="bg-stone-950 border border-white/10 p-6 mt-4 space-y-1 text-white/70">
              <p><strong className="text-white">Dénomination sociale :</strong> La Parfumerie de Grasse</p>
              <p><strong className="text-white">Forme juridique :</strong> SASU (Société par Actions Simplifiée Unipersonnelle)</p>
              <p><strong className="text-white">SIRET :</strong> 82951444700046</p>
              <p><strong className="text-white">Siège social :</strong> 806, Avenue des Plans — 06270 Villeneuve-Loubet</p>
              <p><strong className="text-white">Téléphone :</strong> <a href="tel:0664045145" className="text-gold">06 64 04 51 45</a></p>
              <p><strong className="text-white">Email :</strong> <a href="mailto:vpsdirect0@gmail.com" className="text-gold">vpsdirect0@gmail.com</a></p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">2. Hébergement</h2>
            <p>Ce site est hébergé par Vercel Inc., 340 Pine Street, Suite 700, San Francisco, CA 94104, États-Unis.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">3. Propriété intellectuelle</h2>
            <p>
              Le contenu de ce site (textes, images, graphismes, logo, icônes, etc.) est la propriété exclusive
              de La Parfumerie de Grasse, sauf mention contraire. Toute reproduction, représentation, modification, publication
              ou adaptation de tout ou partie du site est interdite sans autorisation préalable écrite de La Parfumerie de Grasse.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">4. Clause de non-affiliation</h2>
            <p>
              La Parfumerie de Grasse commercialise des parfums génériques <em>inspirés</em> des créations de grandes maisons de
              parfumerie. Les noms de marques cités sur ce site (Chanel, Dior, Guerlain, etc.) sont des marques
              déposées appartenant à leurs propriétaires respectifs. La Parfumerie de Grasse n&apos;est en aucun cas affilié,
              associé, autorisé, approuvé ou officiellement lié à ces marques.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">5. Protection des données personnelles</h2>
            <p>
              Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et
              Libertés, vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données.
              Pour exercer ce droit, contactez-nous à l&apos;adresse : <a href="mailto:vpsdirect0@gmail.com" className="text-gold">vpsdirect0@gmail.com</a>.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">6. Cookies</h2>
            <p>
              Ce site utilise des cookies techniques nécessaires à son fonctionnement (panier d&apos;achat,
              préférences) et des cookies de paiement Stripe. En continuant votre navigation, vous acceptez
              l&apos;utilisation de ces cookies.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-4">7. Responsabilité</h2>
            <p>
              La Parfumerie de Grasse s&apos;efforce d&apos;assurer l&apos;exactitude et la mise à jour des informations diffusées
              sur ce site. Cependant, La Parfumerie de Grasse ne peut garantir l&apos;exactitude, la précision ou l&apos;exhaustivité
              des informations mises à disposition sur ce site.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}
