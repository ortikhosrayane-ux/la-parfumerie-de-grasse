import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import FooterNewsletter from "./FooterNewsletter";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/8 mt-20">
      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Column 1 — Brand (2 cols wide) */}
          <div className="lg:col-span-2">
            <div className="mb-5">
              <span className="text-gold font-display text-xs tracking-[0.4em] uppercase font-light">La Parfumerie</span>
              <br />
              <span className="text-cream font-display text-2xl tracking-[0.3em] uppercase font-semibold">de Grasse</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-2">
              Parfums inspirés des grandes maisons de couture, fabriqués en France avec des matières premières de qualité.
            </p>
            <p className="text-white/55 text-sm font-medium mb-4">
              100 ml · Prix unique 28 € · Satisfait ou Remboursé
            </p>
            <p className="text-white/18 text-xs leading-relaxed mb-6">
              Nos parfums sont des créations <em>inspirées</em> de grandes marques. Ils ne sont ni fabriqués ni commercialisés par ces marques.
            </p>

            {/* Payment logos */}
            <div>
              <p className="text-white/25 text-[10px] tracking-widest uppercase mb-3">Paiement sécurisé</p>
              <div className="flex items-center gap-2 flex-wrap">
                {/* Visa */}
                <div className="payment-badge">
                  <svg viewBox="0 0 38 24" width="38" height="24" xmlns="http://www.w3.org/2000/svg">
                    <rect width="38" height="24" rx="3" fill="#1A1A2E"/>
                    <text x="5" y="17" fontSize="12" fontWeight="700" fill="#1565C0" fontFamily="Arial">VISA</text>
                  </svg>
                </div>
                {/* Mastercard */}
                <div className="payment-badge">
                  <svg viewBox="0 0 38 24" width="38" height="24">
                    <rect width="38" height="24" rx="3" fill="#1A1A2E"/>
                    <circle cx="14" cy="12" r="7" fill="#EB001B" opacity="0.9"/>
                    <circle cx="24" cy="12" r="7" fill="#F79E1B" opacity="0.9"/>
                    <path d="M19 6.8A7 7 0 0122.2 12 7 7 0 0119 17.2 7 7 0 0115.8 12 7 7 0 0119 6.8z" fill="#FF5F00"/>
                  </svg>
                </div>
                {/* AmEx */}
                <div className="payment-badge">
                  <svg viewBox="0 0 38 24" width="38" height="24">
                    <rect width="38" height="24" rx="3" fill="#1A3A5C"/>
                    <text x="4" y="17" fontSize="9" fontWeight="700" fill="white" fontFamily="Arial">AMEX</text>
                  </svg>
                </div>
                {/* PayPal */}
                <div className="payment-badge">
                  <svg viewBox="0 0 38 24" width="38" height="24">
                    <rect width="38" height="24" rx="3" fill="#1A1A2E"/>
                    <text x="3" y="16" fontSize="9" fontWeight="700" fill="#003087" fontFamily="Arial">Pay</text>
                    <text x="17" y="16" fontSize="9" fontWeight="700" fill="#009CDE" fontFamily="Arial">Pal</text>
                  </svg>
                </div>
                {/* Stripe badge */}
                <div className="payment-badge px-2">
                  <svg viewBox="0 0 38 14" width="38" height="14">
                    <text x="0" y="12" fontSize="11" fontWeight="600" fill="#6772E5" fontFamily="Arial">stripe</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2 — Boutique */}
          <div>
            <h4 className="text-white text-xs tracking-[0.3em] uppercase mb-5 font-medium">Boutique</h4>
            <ul className="space-y-3">
              {[
                { href: "/boutique",               label: "Tous les parfums" },
                { href: "/boutique?genre=homme",   label: "Parfums Homme" },
                { href: "/boutique?genre=femme",   label: "Parfums Femme" },
                { href: "/boutique?genre=mixte",   label: "Parfums Mixtes" },
                { href: "/boutique?genre=nouveautes", label: "Nouveautés" },
                { href: "/favoris",                label: "Mes favoris ♡" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/38 hover:text-gold text-sm transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Informations */}
          <div>
            <h4 className="text-white text-xs tracking-[0.3em] uppercase mb-5 font-medium">Informations</h4>
            <ul className="space-y-3">
              {[
                { href: "/a-propos",              label: "À propos" },
                { href: "/faq",                   label: "FAQ" },
                { href: "/guide",                 label: "Guide olfactif" },
                { href: "/contact",               label: "Contact" },
                { href: "/cgv",                   label: "CGV" },
                { href: "/mentions-legales",      label: "Mentions légales" },
                { href: "/politique-confidentialite", label: "Confidentialité" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/38 hover:text-gold text-sm transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact + Newsletter */}
          <div className="space-y-8">
            <div>
              <h4 className="text-white text-xs tracking-[0.3em] uppercase mb-5 font-medium">Contact</h4>
              <address className="not-italic space-y-3 text-sm">
                <div className="flex items-start gap-2 text-white/38">
                  <MapPin size={13} className="shrink-0 mt-0.5 text-gold/45" />
                  <span className="text-xs leading-relaxed">806, Avenue des Plans<br />06270 Villeneuve-Loubet</span>
                </div>
                <a href="tel:0664045145" className="flex items-center gap-2 text-white/38 hover:text-gold transition-colors duration-200 text-xs">
                  <Phone size={13} className="text-gold/45 shrink-0" />
                  06 64 04 51 45
                </a>
                <a href="mailto:vpsdirect0@gmail.com" className="flex items-center gap-2 text-white/38 hover:text-gold transition-colors duration-200 text-xs">
                  <Mail size={13} className="text-gold/45 shrink-0" />
                  vpsdirect0@gmail.com
                </a>
                <p className="text-white/20 text-xs">
                  Lun–Sam · 9h–19h
                </p>
              </address>
            </div>

            {/* Newsletter + social */}
            <FooterNewsletter />
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <p className="text-white/20 text-xs">© 2026 La Parfumerie de Grasse — SASU — SIRET : 82951444700046</p>
            <p className="text-white/12 text-xs mt-0.5">806, Avenue des Plans — 06270 Villeneuve-Loubet</p>
          </div>
          <div className="flex flex-wrap gap-4">
            {[
              { href: "/mentions-legales",          label: "Mentions légales" },
              { href: "/cgv",                        label: "CGV" },
              { href: "/politique-confidentialite",  label: "Confidentialité" },
            ].map((link) => (
              <Link key={link.href} href={link.href} className="text-white/20 hover:text-white/50 text-xs transition-colors duration-200">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
