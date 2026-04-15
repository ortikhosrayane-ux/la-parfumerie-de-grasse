"use client";

import { useState } from "react";
import Link from "next/link";
import ProductCard from "@/app/components/ProductCard";
import { produits } from "@/lib/products";
import { ChevronRight, RotateCcw } from "lucide-react";
import type { Product } from "@/lib/products";

interface Question {
  id: number;
  question: string;
  options: { label: string; value: string; emoji: string }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Pour qui est ce parfum ?",
    options: [
      { label: "Pour moi — Homme",  value: "homme",  emoji: "♂" },
      { label: "Pour moi — Femme",  value: "femme",  emoji: "♀" },
      { label: "Pour les deux",     value: "mixte",  emoji: "⚥" },
    ],
  },
  {
    id: 2,
    question: "Quelle ambiance vous attire le plus ?",
    options: [
      { label: "Frais & marin",       value: "frais",    emoji: "🌊" },
      { label: "Chaud & boisé",       value: "boise",    emoji: "🌲" },
      { label: "Floral & délicat",    value: "floral",   emoji: "🌹" },
      { label: "Oriental & envoûtant", value: "oriental", emoji: "🕌" },
    ],
  },
  {
    id: 3,
    question: "Dans quelle occasion allez-vous porter ce parfum ?",
    options: [
      { label: "Au bureau / quotidien",  value: "day",      emoji: "💼" },
      { label: "En soirée / sortie",     value: "evening",  emoji: "🌙" },
      { label: "Été / plein air",        value: "summer",   emoji: "☀️" },
      { label: "Hiver / cocooning",      value: "winter",   emoji: "❄️" },
    ],
  },
  {
    id: 4,
    question: "Quelle intensité préférez-vous ?",
    options: [
      { label: "Légère & discrète",    value: "light",  emoji: "🪶" },
      { label: "Équilibrée",          value: "medium", emoji: "⚖️" },
      { label: "Forte & persistante", value: "strong", emoji: "🔥" },
    ],
  },
];

// Scoring logic: map product refs to quiz profile keywords
// Each product gets scored based on answers
interface Profile {
  genre: string[];
  ambiance: string[];
  occasion: string[];
  intensite: string[];
}

const PRODUCT_PROFILES: Record<string, Profile> = {
  "41": { genre: ["homme","mixte"], ambiance: ["frais","boise"],    occasion: ["day","summer"],   intensite: ["light","medium"] },
  "14": { genre: ["homme","mixte"], ambiance: ["frais"],             occasion: ["day","summer"],   intensite: ["light","medium"] },
  "21": { genre: ["homme"],         ambiance: ["boise","frais"],     occasion: ["day"],             intensite: ["medium"] },
  "42": { genre: ["homme"],         ambiance: ["oriental","boise"],  occasion: ["evening","winter"], intensite: ["strong","medium"] },
  "1":  { genre: ["homme"],         ambiance: ["oriental","boise"],  occasion: ["evening","winter"], intensite: ["strong"] },
  "40": { genre: ["mixte","homme","femme"], ambiance: ["frais","floral"], occasion: ["day","summer"], intensite: ["light","medium"] },
  "99": { genre: ["femme"],         ambiance: ["oriental","boise"],  occasion: ["evening"],        intensite: ["strong"] },
  "173": { genre: ["femme"],        ambiance: ["floral","oriental"],  occasion: ["evening","day"],  intensite: ["medium","strong"] },
  "63": { genre: ["femme"],         ambiance: ["floral"],             occasion: ["day","summer"],   intensite: ["light","medium"] },
  "145": { genre: ["femme"],        ambiance: ["oriental"],           occasion: ["evening","winter"], intensite: ["strong"] },
  "02": { genre: ["homme"],         ambiance: ["boise","oriental"],   occasion: ["evening","day"],  intensite: ["medium","strong"] },
  "36": { genre: ["homme"],         ambiance: ["boise"],              occasion: ["day"],             intensite: ["medium"] },
};

function scoreProduct(p: Product, answers: Record<number, string>): number {
  const profile = PRODUCT_PROFILES[p.ref];
  if (!profile) {
    // Fallback scoring based on genre only
    const genreAnswer = answers[1];
    if (genreAnswer === "mixte") return 1;
    return p.genre === genreAnswer ? 2 : 0;
  }

  let score = 0;
  if (answers[1] && profile.genre.includes(answers[1])) score += 3;
  if (answers[2] && profile.ambiance.includes(answers[2])) score += 3;
  if (answers[3] && profile.occasion.includes(answers[3])) score += 2;
  if (answers[4] && profile.intensite.includes(answers[4])) score += 2;
  return score;
}

function getResults(answers: Record<number, string>): { product: Product; pct: number }[] {
  const scored = produits
    .map(p => ({ product: p, score: scoreProduct(p, answers) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score);

  const maxScore = scored[0]?.score ?? 1;

  return scored.slice(0, 6).map(x => ({
    product: x.product,
    pct: Math.round((x.score / maxScore) * 100),
  }));
}

export default function QuizContent() {
  const [step, setStep] = useState<"intro" | "quiz" | "results">("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [transitioning, setTransitioning] = useState(false);

  const results = step === "results" ? getResults(answers) : [];

  function startQuiz() {
    setStep("quiz");
    setCurrentQ(0);
    setAnswers({});
    setSelected(null);
  }

  function selectAnswer(value: string) {
    setSelected(value);
    setTransitioning(true);

    setTimeout(() => {
      const newAnswers = { ...answers, [QUESTIONS[currentQ].id]: value };
      setAnswers(newAnswers);
      setSelected(null);
      setTransitioning(false);

      if (currentQ < QUESTIONS.length - 1) {
        setCurrentQ(c => c + 1);
      } else {
        setStep("results");
      }
    }, 350);
  }

  function reset() {
    setStep("intro");
    setCurrentQ(0);
    setAnswers({});
    setSelected(null);
  }

  if (step === "intro") {
    return (
      <>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-stone-950/40 border-b border-white/5 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,168,76,0.06)_0%,transparent_60%)]" />
          <div className="relative max-w-2xl mx-auto px-6">
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">Guide olfactif</p>
            <h1 className="font-display text-5xl text-cream font-light mb-5">
              Trouvez votre<br />
              <span className="text-gradient-gold">parfum idéal</span>
            </h1>
            <p className="text-white/45 text-lg leading-relaxed mb-10">
              Répondez à 4 questions et découvrez les fragrances qui correspondent
              exactement à votre personnalité.
            </p>
            <button
              onClick={startQuiz}
              className="btn-cta-glow btn-ripple relative overflow-hidden inline-flex items-center gap-3 bg-gold text-black px-10 py-4 text-sm tracking-[0.3em] uppercase font-semibold hover:bg-gold-light transition-colors duration-200"
            >
              Commencer le quiz
              <ChevronRight size={16} />
            </button>
            <p className="text-white/25 text-xs mt-4">4 questions · 30 secondes</p>
          </div>
        </section>

        {/* Families info */}
        <section className="py-20 max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">Lexique</p>
            <h2 className="font-display text-3xl text-cream font-light">
              Les familles olfactives
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { name: "Frais & Aquatique",    desc: "Notes marines, citronnées. Légèreté, énergie, fraîcheur.",   icon: "🌊" },
              { name: "Floral",               desc: "Rose, jasmin, pivoine. Féminité, romantisme, délicatesse.",   icon: "🌸" },
              { name: "Boisé",                desc: "Cèdre, santal, vétiver. Solidité, élégance intemporelle.",    icon: "🌲" },
              { name: "Oriental",             desc: "Ambre, vanille, épices. Sensualité, chaleur, mystère.",        icon: "🕌" },
            ].map(f => (
              <div key={f.name} className="bg-black/20 border border-white/6 p-6 hover:border-gold/20 transition-colors duration-300 text-center">
                <p className="text-3xl mb-3">{f.icon}</p>
                <p className="text-cream text-sm font-medium mb-2">{f.name}</p>
                <p className="text-white/35 text-xs leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </>
    );
  }

  if (step === "quiz") {
    const q = QUESTIONS[currentQ];
    const progress = ((currentQ) / QUESTIONS.length) * 100;

    return (
      <section className="min-h-screen pt-24 pb-20 flex items-center">
        <div className="max-w-2xl mx-auto px-6 w-full">
          {/* Progress */}
          <div className="mb-10">
            <div className="flex justify-between text-xs text-white/30 mb-2">
              <span>Question {currentQ + 1} sur {QUESTIONS.length}</span>
              <span>{Math.round(progress + 25)}%</span>
            </div>
            <div className="h-0.5 bg-white/8 overflow-hidden">
              <div
                className="h-full bg-gold transition-all duration-500"
                style={{ width: `${progress + 25}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className={`transition-all duration-300 ${transitioning ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"}`}>
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">Question {currentQ + 1}</p>
            <h2 className="font-display text-3xl md:text-4xl text-cream font-light mb-10">
              {q.question}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {q.options.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => selectAnswer(opt.value)}
                  className={`quiz-option text-left p-5 border transition-all duration-200 group ${
                    selected === opt.value
                      ? "border-gold bg-gold/10 scale-[0.98]"
                      : "border-white/10 bg-black/20 hover:border-gold/40 hover:bg-gold/5"
                  }`}
                >
                  <span className="text-2xl block mb-3">{opt.emoji}</span>
                  <span className={`text-sm font-medium transition-colors ${
                    selected === opt.value ? "text-gold" : "text-cream group-hover:text-gold"
                  }`}>
                    {opt.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Back / reset */}
          <div className="flex items-center justify-between mt-10">
            {currentQ > 0 ? (
              <button
                onClick={() => { setCurrentQ(c => c - 1); setSelected(null); }}
                className="text-white/25 hover:text-white/50 text-sm transition-colors flex items-center gap-1"
              >
                ← Précédent
              </button>
            ) : <span />}
            <button onClick={reset} className="text-white/15 hover:text-white/35 text-xs transition-colors flex items-center gap-1.5">
              <RotateCcw size={11} /> Recommencer
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Results
  return (
    <>
      <section className="pt-28 pb-10 bg-stone-950/40 border-b border-white/5 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">Vos résultats</p>
          <h2 className="font-display text-4xl text-cream font-light mb-3">
            Vos parfums idéaux
          </h2>
          <p className="text-white/40 text-sm mb-6">
            Basé sur vos réponses, voici les fragrances qui vous correspondent le mieux
          </p>
          <button
            onClick={reset}
            className="flex items-center gap-2 mx-auto text-white/35 hover:text-gold text-sm transition-colors"
          >
            <RotateCcw size={13} />
            Refaire le quiz
          </button>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-6">
        {/* Compatibility scores */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map(({ product, pct }, i) => (
            <div key={product.ref} className="relative">
              {/* Compatibility badge */}
              <div className={`absolute top-3 left-3 z-30 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                pct === 100 ? "bg-gold text-black" : "bg-white/10 text-white/70 border border-white/15"
              }`}>
                {pct}% compatible
                {i === 0 && " ⭐"}
              </div>
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/boutique"
            className="btn-slide-fill relative overflow-hidden inline-block border border-gold/50 text-gold px-12 py-4 text-sm tracking-[0.3em] uppercase hover:text-black transition-all duration-300"
          >
            Voir tous les parfums
          </Link>
        </div>
      </section>
    </>
  );
}
