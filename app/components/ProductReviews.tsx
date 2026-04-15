"use client";

import { useState } from "react";
import { getProductRatings } from "@/lib/reviews";
import { ShieldCheck, ChevronDown } from "lucide-react";

interface Props {
  productRef: string;
  productName: string;
}

function StarFill({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.min(1, Math.max(0, rating - i));
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24">
            <defs>
              <linearGradient id={`sf-${i}-${size}`} x1="0" x2="1" y1="0" y2="0">
                <stop offset={`${fill * 100}%`} stopColor="#C9A84C" />
                <stop offset={`${fill * 100}%`} stopColor="rgba(201,168,76,0.18)" />
              </linearGradient>
            </defs>
            <polygon
              points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
              fill={`url(#sf-${i}-${size})`}
              stroke="rgba(201,168,76,0.4)"
              strokeWidth="0.5"
            />
          </svg>
        );
      })}
    </div>
  );
}

function getInitials(name: string) {
  return name.split(" ").slice(0, 2).map(n => n[0]).join("").toUpperCase().slice(0, 2);
}

export default function ProductReviews({ productRef, productName }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formRating, setFormRating] = useState(5);
  const [formText, setFormText] = useState("");
  const [formName, setFormName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const data = getProductRatings(productRef);
  const totalDist = Object.values(data.distribution).reduce((a, b) => a + b, 0);
  const visibleReviews = expanded ? data.reviews : data.reviews.slice(0, 3);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="border-t border-white/8 pt-12 mt-8">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
        <div>
          <h2 className="font-display text-2xl text-cream font-light">Avis clients</h2>
          <p className="text-white/35 text-sm mt-0.5">{data.count} avis vérifiés pour {productName}</p>
        </div>
        <button
          onClick={() => setShowForm(f => !f)}
          className="text-xs border border-gold/40 text-gold px-4 py-2 hover:bg-gold/10 transition-colors tracking-wide"
        >
          + Laisser un avis
        </button>
      </div>

      {/* Overall rating + distribution */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10 bg-black/20 border border-white/6 p-6">
        {/* Score global */}
        <div className="flex flex-col items-center justify-center text-center border-b sm:border-b-0 sm:border-r border-white/8 pb-6 sm:pb-0 sm:pr-8">
          <p className="font-display font-semibold text-gradient-gold leading-none mb-3"
             style={{ fontSize: "clamp(3rem, 8vw, 4.5rem)" }}>
            {data.average.toFixed(1)}
          </p>
          <StarFill rating={data.average} size={18} />
          <p className="text-white/35 text-xs mt-2">sur 5 · {data.count} avis</p>
        </div>

        {/* Distribution */}
        <div className="flex flex-col gap-2 justify-center">
          {[5, 4, 3, 2, 1].map(star => {
            const count = data.distribution[star] ?? 0;
            const pct = totalDist > 0 ? Math.round((count / totalDist) * 100) : 0;
            return (
              <div key={star} className="flex items-center gap-3">
                <span className="text-white/35 text-xs w-4 text-right shrink-0">{star}</span>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="#C9A84C" className="shrink-0">
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                </svg>
                <div className="flex-1 h-1.5 bg-white/6 overflow-hidden">
                  <div
                    className="h-full bg-gold transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-white/30 text-xs w-8 shrink-0">{pct}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review form */}
      {showForm && !submitted && (
        <form onSubmit={handleSubmit} className="mb-8 bg-black/20 border border-white/8 p-6 animate-fade-in">
          <h3 className="font-display text-lg text-cream mb-4">Partagez votre avis</h3>

          {/* Star picker */}
          <div className="mb-4">
            <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Note</p>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFormRating(s)}
                  className="transition-transform hover:scale-110"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24"
                       fill={s <= formRating ? "#C9A84C" : "rgba(201,168,76,0.15)"}>
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <input
              required
              type="text"
              value={formName}
              onChange={e => setFormName(e.target.value)}
              placeholder="Votre prénom *"
              className="bg-black/30 border border-white/10 px-3 py-2.5 text-sm text-cream placeholder-white/25 outline-none focus:border-gold/35 transition-colors"
            />
            <input
              type="text"
              placeholder="Votre ville (optionnel)"
              className="bg-black/30 border border-white/10 px-3 py-2.5 text-sm text-cream placeholder-white/25 outline-none focus:border-gold/35 transition-colors"
            />
          </div>
          <textarea
            required
            value={formText}
            onChange={e => setFormText(e.target.value)}
            placeholder="Décrivez votre expérience avec ce parfum..."
            rows={3}
            className="w-full bg-black/30 border border-white/10 px-3 py-2.5 text-sm text-cream placeholder-white/25 outline-none focus:border-gold/35 transition-colors resize-none mb-4"
          />
          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-gold text-black px-6 py-2.5 text-sm font-medium hover:bg-gold-light transition-colors"
            >
              Publier mon avis
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-white/35 text-sm hover:text-white/60 transition-colors"
            >
              Annuler
            </button>
          </div>
        </form>
      )}
      {showForm && submitted && (
        <div className="mb-8 bg-gold/10 border border-gold/25 p-5 text-gold text-sm animate-fade-in">
          ✓ Merci pour votre avis ! Il sera visible après modération.
        </div>
      )}

      {/* Reviews list */}
      <div className="space-y-5">
        {visibleReviews.map(review => (
          <article key={review.id} className="border border-white/7 bg-black/15 p-5 hover:border-white/12 transition-colors">
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-bold text-black shrink-0"
                style={{ background: review.avatar }}
              >
                {getInitials(review.author)}
              </div>

              <div className="flex-1 min-w-0">
                {/* Header */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                  <span className="text-cream text-sm font-medium">{review.author}</span>
                  <span className="text-white/25 text-xs">{review.city}</span>
                  {review.verified && (
                    <span className="flex items-center gap-1 text-[10px] text-green-400/70 border border-green-400/20 bg-green-400/5 px-2 py-0.5">
                      <ShieldCheck size={9} />
                      Achat vérifié
                    </span>
                  )}
                  <span className="text-white/20 text-xs ml-auto">{review.date}</span>
                </div>

                <StarFill rating={review.rating} size={12} />

                <p className="text-white/60 text-sm leading-relaxed mt-2">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Show more */}
      {data.reviews.length > 3 && (
        <button
          onClick={() => setExpanded(e => !e)}
          className="mt-6 w-full flex items-center justify-center gap-2 py-3 border border-white/8 text-white/40 hover:border-gold/30 hover:text-gold text-sm transition-all duration-200"
        >
          {expanded ? "Voir moins" : `Voir les ${data.reviews.length - 3} autres avis`}
          <ChevronDown size={14} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      )}
    </section>
  );
}
