import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-5">
              <span className="text-gold font-display text-xs tracking-[0.4em] uppercase font-light">
                VPS
              </span>
              <br />
              <span className="text-cream font-display text-2xl tracking-[0.3em] uppercase font-semibold">
                DIRECT
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-4">
              Parfums inspirés des grandes maisons de couture, fabriqués en
              France avec des matières premières de qualité.
              <br />
              <strong className="text-white/60">
                100 ml — Prix unique 28 € — Satisfait ou Remboursé
              </strong>
            </p>
            <p className="text-white/20 text-xs">
              Tous nos parfums sont des créations <em>inspirées</em> de grandes
              marques. Ils ne sont ni fabriqués ni commercialisés par ces
              marques.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white text-xs tracking-[0.3em] uppercase mb-5 font-medium">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Accueil" },
                { href: "/boutique", label: "Boutique" },
                { href: "/boutique?genre=homme", label: "Parfums Homme" },
                { href: "/boutique?genre=femme", label: "Parfums Femme" },
                { href: "/boutique?genre=mixte", label: "Parfums Mixtes" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/40 hover:text-gold text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs tracking-[0.3em] uppercase mb-5 font-medium">
              Contact
            </h4>
            <address className="not-italic space-y-3 text-sm">
              <div className="flex items-start gap-2 text-white/40">
                <MapPin size={14} className="shrink-0 mt-0.5 text-gold/50" />
                <span>
                  806, Avenue des Plans
                  <br />
                  06270 Villeneuve-Loubet
                </span>
              </div>
              <a
                href="tel:0664045145"
                className="flex items-center gap-2 text-white/40 hover:text-gold transition-colors duration-200"
              >
                <Phone size={14} className="text-gold/50" />
                06 64 04 51 45
              </a>
              <a
                href="mailto:vpsdirect0@gmail.com"
                className="flex items-center gap-2 text-white/40 hover:text-gold transition-colors duration-200"
              >
                <Mail size={14} className="text-gold/50" />
                vpsdirect0@gmail.com
              </a>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-white/20 text-xs">
                © 2026 VPS DIRECT — SASU — SIRET : 82951444700046
              </p>
              <p className="text-white/15 text-xs">
                806, Avenue des Plans — 06270 Villeneuve-Loubet
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              {[
                { href: "/mentions-legales", label: "Mentions légales" },
                { href: "/cgv", label: "CGV" },
                {
                  href: "/politique-confidentialite",
                  label: "Confidentialité",
                },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/20 hover:text-white/50 text-xs transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
