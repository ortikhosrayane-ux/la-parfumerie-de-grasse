import type { Metadata } from "next";
import FaqContent from "./FaqContent";
import JsonLd from "@/app/components/JsonLd";

export const metadata: Metadata = {
  title: "Questions Fréquentes | La Parfumerie de Grasse",
  description: "Trouvez les réponses à vos questions sur nos parfums, la livraison, les retours et notre garantie satisfait ou remboursé.",
  alternates: { canonical: "https://vpsdirect.fr/faq" },
  openGraph: { title: "FAQ | La Parfumerie de Grasse", description: "Toutes les réponses à vos questions sur La Parfumerie de Grasse.", url: "https://vpsdirect.fr/faq" },
};

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Quelle est la différence entre vos parfums et les originaux ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Nos parfums sont des créations inspirées des grandes fragrances iconiques. Ils partagent la même structure olfactive — notes de tête, de cœur et de fond — et utilisent des matières premières de qualité, mais ils ne sont pas fabriqués par les maisons de couture originales. Résultat : une fragrance très proche, à un prix 80% inférieur." },
    },
    {
      "@type": "Question",
      "name": "Quelle est la contenance et quelle est la tenue du parfum ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Tous nos flacons sont des vaporisateurs de 100 ml. La tenue varie selon les fragrances et les peaux, mais en moyenne nos parfums tiennent 6 à 10 heures. Certaines fragrances orientales peuvent tenir toute la journée." },
    },
    {
      "@type": "Question",
      "name": "Vos parfums contiennent-ils des substances allergènes ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Nos parfums sont fabriqués en France conformément à la réglementation IFRA et aux directives européennes. La liste complète des ingrédients et allergènes potentiels est disponible sur chaque fiche produit." },
    },
    {
      "@type": "Question",
      "name": "Comment passer une commande ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Parcourez notre boutique, ajoutez les parfums souhaités à votre panier, puis suivez les étapes de paiement. Nous acceptons les cartes bancaires (Visa, Mastercard, American Express) et PayPal via notre partenaire Stripe." },
    },
    {
      "@type": "Question",
      "name": "Puis-je modifier ou annuler ma commande après paiement ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Si votre commande n'a pas encore été préparée, contactez-nous immédiatement au 06 64 04 51 45 ou par email. En dehors de ces cas, les commandes en cours d'expédition ne peuvent plus être modifiées." },
    },
    {
      "@type": "Question",
      "name": "Quels sont les délais et frais de livraison ?",
      "acceptedAnswer": { "@type": "Answer", "text": "La livraison standard est à 4,90 € et prend 3 à 5 jours ouvrés. La livraison est offerte à partir de 5 flacons (140 €). Nous expédions depuis Villeneuve-Loubet (06) via Colissimo/La Poste." },
    },
    {
      "@type": "Question",
      "name": "Livrez-vous à l'international ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Actuellement nous livrons en France métropolitaine et dans les DOM. Pour les livraisons en Corse et dans les DOM, comptez 5 à 7 jours ouvrés. L'international est en cours de déploiement." },
    },
    {
      "@type": "Question",
      "name": "Puis-je retourner un parfum ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui ! Nous offrons une garantie satisfait ou remboursé sous 14 jours. Le parfum doit être retourné dans son état d'origine. Contactez-nous d'abord pour obtenir le numéro de retour, et nous organisons le remboursement intégral sous 5 jours ouvrés." },
    },
    {
      "@type": "Question",
      "name": "Que faire si je reçois un produit endommagé ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Prenez des photos immédiatement et contactez-nous dans les 48h suivant la réception (06 64 04 51 45 ou vpsdirect0@gmail.com). Nous vous envoyons un remplacement sans frais supplémentaires." },
    },
  ],
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={FAQ_JSONLD} />
      <FaqContent />
    </>
  );
}
