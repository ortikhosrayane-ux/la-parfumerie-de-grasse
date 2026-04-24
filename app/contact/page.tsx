import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contactez-nous | La Parfumerie de Grasse",
  description: "Besoin d'aide ? Contactez La Parfumerie de Grasse par email, téléphone ou WhatsApp. Réponse sous 24h.",
  alternates: { canonical: "https://vpsdirect.fr/contact" },
  openGraph: { title: "Contact | La Parfumerie de Grasse", description: "Réponse sous 24h — par email, téléphone ou WhatsApp.", url: "https://vpsdirect.fr/contact" },
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="py-16 bg-black border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-gold text-xs tracking-[0.5em] uppercase mb-3">
            La Parfumerie de Grasse
          </p>
          <h1 className="font-display text-5xl text-cream font-light">
            Nous contacter
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Infos */}
          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-8">
              Nos coordonnées
            </h2>

            <div className="space-y-6">
              {[
                {
                  icon: <MapPin size={18} className="text-gold/60" />,
                  label: "Adresse",
                  content: (
                    <>
                      806, Avenue des Plans
                      <br />
                      06270 Villeneuve-Loubet
                      <br />
                      France
                    </>
                  ),
                },
                {
                  icon: <Phone size={18} className="text-gold/60" />,
                  label: "Téléphone",
                  content: (
                    <a
                      href="tel:0664045145"
                      className="text-gold hover:text-gold-light transition-colors"
                    >
                      06 64 04 51 45
                    </a>
                  ),
                },
                {
                  icon: <Mail size={18} className="text-gold/60" />,
                  label: "E-mail",
                  content: (
                    <a
                      href="mailto:vpsdirect0@gmail.com"
                      className="text-gold hover:text-gold-light transition-colors"
                    >
                      vpsdirect0@gmail.com
                    </a>
                  ),
                },
                {
                  icon: <Clock size={18} className="text-gold/60" />,
                  label: "Disponibilité",
                  content: (
                    <>
                      Lundi – Vendredi : 9h – 18h
                      <br />
                      Samedi : 10h – 16h
                    </>
                  ),
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="mt-0.5 shrink-0">{item.icon}</div>
                  <div>
                    <p className="text-white/30 text-xs tracking-wider uppercase mb-1">
                      {item.label}
                    </p>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Info box */}
            <div className="mt-10 bg-gold/5 border border-gold/20 p-6">
              <p className="text-gold text-sm font-medium mb-2">
                Satisfait ou Remboursé
              </p>
              <p className="text-white/50 text-sm leading-relaxed">
                Vous n&apos;êtes pas satisfait de votre commande ? Contactez-nous
                dans les <strong className="text-white/70">14 jours</strong> suivant
                la réception et nous vous remboursons intégralement, sans questions.
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="font-display text-2xl text-cream font-light mb-8">
              Formulaire de contact
            </h2>

            <form
              action={`mailto:vpsdirect0@gmail.com`}
              method="get"
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                    Prénom
                  </label>
                  <input
                    type="text"
                    name="prenom"
                    required
                    className="w-full bg-stone-950 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors"
                    placeholder="Jean"
                  />
                </div>
                <div>
                  <label className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                    Nom
                  </label>
                  <input
                    type="text"
                    name="nom"
                    required
                    className="w-full bg-stone-950 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors"
                    placeholder="Dupont"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full bg-stone-950 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors"
                  placeholder="jean.dupont@email.fr"
                />
              </div>

              <div>
                <label className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                  Téléphone (optionnel)
                </label>
                <input
                  type="tel"
                  name="telephone"
                  className="w-full bg-stone-950 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors"
                  placeholder="06 XX XX XX XX"
                />
              </div>

              <div>
                <label className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                  Sujet
                </label>
                <select
                  name="sujet"
                  className="w-full bg-stone-950 border border-white/10 text-white/70 px-4 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors cursor-pointer"
                >
                  <option value="commande">Question sur une commande</option>
                  <option value="produit">Question produit</option>
                  <option value="retour">Retour / Remboursement</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-white/40 text-xs tracking-wider uppercase mb-2">
                  Message
                </label>
                <textarea
                  name="body"
                  rows={5}
                  required
                  className="w-full bg-stone-950 border border-white/10 text-white placeholder-white/20 px-4 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors resize-none"
                  placeholder="Votre message…"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gold text-black py-4 text-sm tracking-[0.3em] uppercase font-semibold hover:bg-gold-light transition-colors duration-200"
              >
                Envoyer le message
              </button>

              <p className="text-white/20 text-xs text-center">
                Ou contactez-nous directement à{" "}
                <a
                  href="mailto:vpsdirect0@gmail.com"
                  className="text-gold/50 hover:text-gold"
                >
                  vpsdirect0@gmail.com
                </a>
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
