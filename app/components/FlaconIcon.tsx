/**
 * FlaconIcon — 5 variantes SVG élégantes, une par genre + variant
 * ViewBox 60×120 pour toutes les variantes (ratio 1:2)
 *
 * Homme variant 1 "Empire"   — angulaire, bleu nuit / acier
 * Homme variant 2 "Athlète"  — cylindrique, acier / gris chrome
 * Femme variant 1 "Arabesque"— courbe classique, rose / or
 * Femme variant 2 "Moderne"  — ovale contemporain, violet / rose
 * Mixte variant 1 "Cristal"  — géométrique facetté, ambre / violet
 */

export type BouteillreGenre = "homme" | "femme" | "mixte";

interface Props {
  genre: BouteillreGenre;
  productRef?: string;
  isNew?: boolean;
  size?: number; // hauteur en px
  className?: string;
}

/** Sélectionne la variante 1 ou 2 de manière stable selon la ref */
function pickVariant(ref: string): 1 | 2 {
  const n = String(ref)
    .split("")
    .reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return n % 2 === 0 ? 1 : 2;
}

/* ─────────────────────────────────────────────
   VARIANTE H1 — "Empire" — angulaire bleu nuit
───────────────────────────────────────────── */
function H1({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`h1b-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#091525" />
          <stop offset="40%" stopColor="#142e52" />
          <stop offset="100%" stopColor="#091525" />
        </linearGradient>
        <linearGradient id={`h1c-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1a3355" />
          <stop offset="50%" stopColor="#2b5080" />
          <stop offset="100%" stopColor="#1a3355" />
        </linearGradient>
        <linearGradient id={`h1l-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2060a0" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#2060a0" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      {/* Buse */}
      <rect x="27" y="3" width="6" height="5" rx="1" fill="#0d2040" />
      {/* Col fin */}
      <rect x="24" y="7" width="12" height="5" rx="0.5" fill="#111f30" />
      {/* Capuchon principal */}
      <rect x="18" y="11" width="24" height="11" rx="1" fill={`url(#h1c-${id})`} />
      {/* Jointure col-épaules */}
      <rect x="22" y="21" width="16" height="5" rx="0.5" fill="#0f1e30" />
      {/* Épaules angulaires */}
      <polygon points="14,26 22,26 22,33 14,35" fill={`url(#h1b-${id})`} />
      <polygon points="46,26 38,26 38,33 46,35" fill={`url(#h1b-${id})`} />
      {/* Corps principal */}
      <rect x="14" y="35" width="32" height="67" rx="0.5" fill={`url(#h1b-${id})`} />
      {/* Liquide intérieur */}
      <rect x="15" y="58" width="30" height="43" rx="0.5" fill={`url(#h1l-${id})`} />
      {/* Zone étiquette */}
      <rect
        x="17"
        y="45"
        width="26"
        height="38"
        fill="white"
        fillOpacity="0.03"
        stroke="white"
        strokeWidth="0.3"
        strokeOpacity="0.1"
      />
      {/* Lignes étiquette */}
      <rect x="21" y="52" width="18" height="1.5" rx="0.75" fill="white" fillOpacity="0.22" />
      <rect x="23" y="56.5" width="14" height="1" rx="0.5" fill="#5090c0" fillOpacity="0.5" />
      <rect x="22" y="61" width="16" height="1" rx="0.5" fill="white" fillOpacity="0.1" />
      <rect x="24" y="68" width="12" height="1" rx="0.5" fill="#5090c0" fillOpacity="0.25" />
      <rect x="22" y="72" width="16" height="0.8" rx="0.4" fill="white" fillOpacity="0.07" />
      {/* Reflet lumineux */}
      <rect x="15.5" y="36" width="3" height="53" rx="1.5" fill="white" fillOpacity="0.07" />
      <rect x="40" y="36" width="2" height="30" rx="1" fill="white" fillOpacity="0.03" />
      {/* Reflet bas */}
      <ellipse cx="30" cy="103" rx="11" ry="1.5" fill="#3070b0" fillOpacity="0.18" />
    </>
  );
}

/* ─────────────────────────────────────────────
   VARIANTE H2 — "Athlète" — cylindrique acier
───────────────────────────────────────────── */
function H2({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`h2b-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0d1a28" />
          <stop offset="35%" stopColor="#1a3050" />
          <stop offset="65%" stopColor="#1e3860" />
          <stop offset="100%" stopColor="#0d1a28" />
        </linearGradient>
        <linearGradient id={`h2c-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#222e3c" />
          <stop offset="50%" stopColor="#3a5068" />
          <stop offset="100%" stopColor="#222e3c" />
        </linearGradient>
        <linearGradient id={`h2l-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3870a0" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#3870a0" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      {/* Buse ronde */}
      <ellipse cx="30" cy="5" rx="4" ry="3" fill="#141f2c" />
      {/* Col */}
      <rect x="25" y="7" width="10" height="7" rx="2" fill="#182434" />
      {/* Capuchon dôme */}
      <path d="M 19 13 Q 19 8 30 8 Q 41 8 41 13 L 41 21 L 19 21 Z" fill={`url(#h2c-${id})`} />
      {/* Bande métal cap */}
      <rect x="19" y="20" width="22" height="3" fill="#2a3f55" />
      {/* Corps cylindrique légèrement courbé */}
      <path
        d="M 20 23 Q 15 35 15 58 Q 15 80 17 98 L 43 98 Q 45 80 45 58 Q 45 35 40 23 Z"
        fill={`url(#h2b-${id})`}
      />
      {/* Bande horizontale décorative (style sportif) */}
      <path
        d="M 15 60 Q 15 58 16 57 L 44 57 Q 45 58 45 60 L 45 65 Q 45 67 44 67 L 16 67 Q 15 67 15 65 Z"
        fill="#1a3555"
        fillOpacity="0.7"
      />
      <rect x="15" y="62" width="30" height="1.5" fill="#4a80b0" fillOpacity="0.35" />
      {/* Liquide */}
      <path
        d="M 16 68 Q 15 75 15 85 Q 15 93 17 98 L 43 98 Q 45 93 45 85 Q 45 75 44 68 Z"
        fill={`url(#h2l-${id})`}
      />
      {/* Étiquette */}
      <rect x="18" y="35" width="24" height="22" fill="white" fillOpacity="0.03" stroke="white" strokeWidth="0.3" strokeOpacity="0.08" />
      <rect x="22" y="41" width="16" height="1.5" rx="0.75" fill="white" fillOpacity="0.2" />
      <rect x="24" y="45" width="12" height="1" rx="0.5" fill="#5090b8" fillOpacity="0.4" />
      <rect x="23" y="49" width="14" height="1" rx="0.5" fill="white" fillOpacity="0.08" />
      {/* Reflets */}
      <path d="M 16 24 Q 15.5 35 15.5 50 L 18 50 Q 18 35 18.5 24 Z" fill="white" fillOpacity="0.06" />
      <ellipse cx="30" cy="99" rx="12" ry="1.5" fill="#3070a0" fillOpacity="0.15" />
    </>
  );
}

/* ─────────────────────────────────────────────
   VARIANTE F1 — "Arabesque" — courbe classique rose/or
───────────────────────────────────────────── */
function F1({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`f1b-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#200a14" />
          <stop offset="30%" stopColor="#3d1525" />
          <stop offset="60%" stopColor="#4a1a2e" />
          <stop offset="100%" stopColor="#200a14" />
        </linearGradient>
        <linearGradient id={`f1c-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8a6020" />
          <stop offset="40%" stopColor="#c9a84c" />
          <stop offset="70%" stopColor="#e8d580" />
          <stop offset="100%" stopColor="#8a6020" />
        </linearGradient>
        <linearGradient id={`f1l-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c05070" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#c05070" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      {/* Buse fine */}
      <rect x="28" y="2" width="4" height="7" rx="2" fill="#7a5018" />
      {/* Col très fin et élancé */}
      <rect x="26" y="8" width="8" height="3" rx="0.5" fill="#c9a84c" fillOpacity="0.8" />
      <rect x="27" y="10" width="6" height="10" rx="0.5" fill="#1a0a10" />
      {/* Capuchon doré élégant */}
      <path d="M 22 10 Q 22 6 30 6 Q 38 6 38 10 L 38 18 L 22 18 Z" fill={`url(#f1c-${id})`} />
      {/* Bague or cap-corps */}
      <rect x="24" y="18" width="12" height="2.5" rx="0.5" fill="#c9a84c" fillOpacity="0.7" />
      {/* Épaules */}
      <rect x="27" y="20" width="6" height="8" rx="0.5" fill="#1a0a10" />
      {/* Corps en arabesque — forme vase */}
      <path
        d="M 27 28 Q 20 38 18 52 Q 16 64 16 76 Q 16 90 20 97 L 40 97 Q 44 90 44 76 Q 44 64 42 52 Q 40 38 33 28 Z"
        fill={`url(#f1b-${id})`}
      />
      {/* Liquide */}
      <path
        d="M 18 68 Q 16 78 16 85 Q 16 93 20 97 L 40 97 Q 44 93 44 85 Q 44 78 42 68 Z"
        fill={`url(#f1l-${id})`}
      />
      {/* Étiquette */}
      <path
        d="M 19 45 Q 18 48 18 52 L 42 52 Q 42 48 41 45 Z"
        fill="white"
        fillOpacity="0.03"
      />
      <rect x="19" y="45" width="22" height="30" fill="white" fillOpacity="0.025" stroke="white" strokeWidth="0.3" strokeOpacity="0.08" />
      <rect x="22" y="51" width="16" height="1.5" rx="0.75" fill="white" fillOpacity="0.22" />
      <rect x="24" y="55.5" width="12" height="1" rx="0.5" fill="#d4899a" fillOpacity="0.5" />
      <rect x="23" y="59" width="14" height="1" rx="0.5" fill="white" fillOpacity="0.1" />
      <rect x="25" y="67" width="10" height="0.8" rx="0.4" fill="#d4899a" fillOpacity="0.3" />
      {/* Reflets */}
      <path d="M 19 30 Q 18 40 18 55 L 20.5 55 Q 20.5 40 21.5 30 Z" fill="white" fillOpacity="0.07" />
      <path d="M 39 30 Q 40 40 40 50 L 41.5 50 Q 41.5 40 40.5 30 Z" fill="white" fillOpacity="0.03" />
      {/* Bague bas */}
      <ellipse cx="30" cy="97" rx="10" ry="1.5" fill="#c9a84c" fillOpacity="0.12" />
      <ellipse cx="30" cy="98.5" rx="9" ry="1" fill="#c05070" fillOpacity="0.15" />
    </>
  );
}

/* ─────────────────────────────────────────────
   VARIANTE F2 — "Moderne" — ovale violet/rose
───────────────────────────────────────────── */
function F2({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`f2b-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#100820" />
          <stop offset="35%" stopColor="#22104a" />
          <stop offset="65%" stopColor="#2a1858" />
          <stop offset="100%" stopColor="#100820" />
        </linearGradient>
        <linearGradient id={`f2c-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a2090" />
          <stop offset="100%" stopColor="#3a1060" />
        </linearGradient>
        <linearGradient id={`f2l-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8050c0" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#8050c0" stopOpacity="0.07" />
        </linearGradient>
        <radialGradient id={`f2btn-${id}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#7040b0" />
          <stop offset="100%" stopColor="#3a1060" />
        </radialGradient>
      </defs>
      {/* Buse */}
      <rect x="27.5" y="3" width="5" height="6" rx="2.5" fill="#3a1060" />
      {/* Capuchon sphérique/dôme */}
      <path
        d="M 20 9 Q 20 3 30 3 Q 40 3 40 9 L 40 19 Q 40 23 30 23 Q 20 23 20 19 Z"
        fill={`url(#f2btn-${id})`}
      />
      {/* Anneau séparateur or */}
      <rect x="22" y="22" width="16" height="2" rx="0.5" fill="#c9a84c" fillOpacity="0.6" />
      {/* Corps ovale moderne */}
      <path
        d="M 21 24 Q 13 34 13 56 Q 13 80 18 96 L 42 96 Q 47 80 47 56 Q 47 34 39 24 Z"
        fill={`url(#f2b-${id})`}
      />
      {/* Liquide */}
      <path
        d="M 14 68 Q 13 78 13 85 Q 13 92 18 96 L 42 96 Q 47 92 47 85 Q 47 78 46 68 Z"
        fill={`url(#f2l-${id})`}
      />
      {/* Étiquette */}
      <path
        d="M 15 42 Q 13 48 13 54 L 47 54 Q 47 48 45 42 Z"
        fill="white"
        fillOpacity="0.02"
      />
      <rect x="16" y="42" width="28" height="28" fill="white" fillOpacity="0.025" stroke="white" strokeWidth="0.3" strokeOpacity="0.08" />
      <rect x="20" y="49" width="20" height="1.5" rx="0.75" fill="white" fillOpacity="0.22" />
      <rect x="22" y="53.5" width="16" height="1" rx="0.5" fill="#a070d0" fillOpacity="0.5" />
      <rect x="21" y="57" width="18" height="1" rx="0.5" fill="white" fillOpacity="0.1" />
      <rect x="23" y="63" width="14" height="0.8" rx="0.4" fill="#a070d0" fillOpacity="0.3" />
      {/* Reflets */}
      <path d="M 14 26 Q 13 36 13 50 L 16 50 Q 16 36 17 26 Z" fill="white" fillOpacity="0.07" />
      <ellipse cx="30" cy="97" rx="12" ry="1.5" fill="#8050c0" fillOpacity="0.18" />
    </>
  );
}

/* ─────────────────────────────────────────────
   VARIANTE M1 — "Cristal" — géométrique ambre/violet
───────────────────────────────────────────── */
function M1({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`m1b-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#150900" />
          <stop offset="35%" stopColor="#3a2000" />
          <stop offset="65%" stopColor="#442800" />
          <stop offset="100%" stopColor="#150900" />
        </linearGradient>
        <linearGradient id={`m1c-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c9a84c" />
          <stop offset="50%" stopColor="#e8d580" />
          <stop offset="100%" stopColor="#8a6020" />
        </linearGradient>
        <linearGradient id={`m1l-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#8050a0" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      {/* Buse */}
      <rect x="26" y="3" width="8" height="5" rx="0.5" fill="#3a2000" />
      {/* Col carré */}
      <rect x="24" y="7" width="12" height="5" rx="0.5" fill="#251200" />
      {/* Capuchon hexagonal */}
      <path
        d="M 19 11 L 41 11 L 44 16 L 44 21 L 16 21 L 16 16 Z"
        fill={`url(#m1c-${id})`}
      />
      {/* Corps facetté */}
      <path
        d="M 14 21 L 46 21 L 48 28 L 48 97 L 12 97 L 12 28 Z"
        fill={`url(#m1b-${id})`}
      />
      {/* Facettes diagonales (effet cristal) */}
      <line x1="12" y1="38" x2="48" y2="44" stroke="#c9a84c" strokeWidth="0.4" strokeOpacity="0.15" />
      <line x1="12" y1="55" x2="48" y2="61" stroke="#c9a84c" strokeWidth="0.3" strokeOpacity="0.1" />
      <line x1="20" y1="21" x2="12" y2="45" stroke="#c9a84c" strokeWidth="0.4" strokeOpacity="0.12" />
      <line x1="40" y1="21" x2="48" y2="45" stroke="#c9a84c" strokeWidth="0.4" strokeOpacity="0.12" />
      {/* Liquide */}
      <rect x="13" y="65" width="34" height="31" fill={`url(#m1l-${id})`} />
      {/* Étiquette */}
      <rect x="16" y="38" width="28" height="32" fill="white" fillOpacity="0.025" stroke="white" strokeWidth="0.3" strokeOpacity="0.1" />
      <rect x="19" y="45" width="22" height="1.5" rx="0.75" fill="white" fillOpacity="0.25" />
      <rect x="21" y="49.5" width="18" height="1" rx="0.5" fill="#c9a84c" fillOpacity="0.5" />
      <rect x="20" y="53" width="20" height="1" rx="0.5" fill="white" fillOpacity="0.1" />
      <rect x="22" y="60" width="16" height="0.8" rx="0.4" fill="#a070d0" fillOpacity="0.35" />
      {/* Reflets */}
      <rect x="13" y="22" width="4" height="60" rx="1" fill="white" fillOpacity="0.06" />
      <rect x="44" y="22" width="2.5" height="35" rx="1" fill="white" fillOpacity="0.035" />
      <ellipse cx="30" cy="98" rx="14" ry="1.5" fill="#c9a84c" fillOpacity="0.2" />
    </>
  );
}

/* ─────────────────────────────────────────────
   COMPOSANT PRINCIPAL
───────────────────────────────────────────── */
export default function FlaconIcon({
  genre,
  productRef = "1",
  isNew = false,
  size = 100,
  className = "",
}: Props) {
  const v = pickVariant(productRef);
  const id = `${genre}${productRef}`;
  const w = Math.round(size * 0.5); // ratio 1:2

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: w, height: size }}
    >
      {/* Glow doré pour les nouveautés */}
      {isNew && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            boxShadow: "0 0 28px 10px rgba(201,168,76,0.35)",
            animation: "glowPulse 2s ease-in-out infinite",
          }}
        />
      )}

      <svg
        viewBox="0 0 60 120"
        width={w}
        height={size}
        aria-hidden="true"
        role="img"
      >
        {genre === "homme" && v === 1 && <H1 id={id} />}
        {genre === "homme" && v === 2 && <H2 id={id} />}
        {genre === "femme" && v === 1 && <F1 id={id} />}
        {genre === "femme" && v === 2 && <F2 id={id} />}
        {genre === "mixte" && <M1 id={id} />}
      </svg>
    </div>
  );
}
