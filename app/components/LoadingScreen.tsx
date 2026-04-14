"use client";

import { useEffect, useState } from "react";

const BRAND = "VPS DIRECT";
const SUBTITLE = "Grasse — Capitale Mondiale du Parfum";

export default function LoadingScreen() {
  const [phase, setPhase] = useState<"hidden" | "letters" | "flash" | "sub" | "out" | "gone">("hidden");
  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    if (typeof sessionStorage === "undefined") return;
    if (sessionStorage.getItem("vpsd_loaded")) return;
    sessionStorage.setItem("vpsd_loaded", "1");

    setPhase("letters");
    let count = 0;
    const letterInterval = setInterval(() => {
      count++;
      setLitCount(count);
      if (count >= BRAND.length) {
        clearInterval(letterInterval);
        setTimeout(() => setPhase("flash"), 120);
        setTimeout(() => setPhase("sub"), 500);
        setTimeout(() => setPhase("out"), 2000);
        setTimeout(() => setPhase("gone"), 2700);
      }
    }, 90);

    return () => clearInterval(letterInterval);
  }, []);

  if (phase === "hidden" || phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999999,
        background: "#050505",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        opacity: phase === "out" ? 0 : 1,
        transform: phase === "out" ? "scale(1.04)" : "scale(1)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
        pointerEvents: phase === "out" ? "none" : "all",
      }}
    >
      {/* Gold flash overlay */}
      {phase === "flash" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(232,213,128,0.18) 40%, rgba(255,240,160,0.45) 50%, rgba(232,213,128,0.18) 60%, transparent 100%)",
            backgroundSize: "300% 100%",
            animation: "flashSweep 0.55s ease-out forwards",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Gold "V" mark */}
      <div
        style={{
          width: 48,
          height: 48,
          background: "linear-gradient(135deg,#C9A84C,#E8D580)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 8,
          opacity: litCount > 0 ? 1 : 0,
          transform: litCount > 0 ? "scale(1)" : "scale(0.4)",
          transition: "opacity 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 26,
            color: "#000",
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          V
        </span>
      </div>

      {/* Letter-by-letter brand name */}
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(28px, 6vw, 52px)",
          fontWeight: 300,
          letterSpacing: "0.5em",
          color: "#F5F0E8",
          display: "flex",
        }}
      >
        {BRAND.split("").map((char, i) => (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: i < litCount ? 1 : 0,
              transform: i < litCount ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.25s ease, transform 0.35s cubic-bezier(0.34,1.56,0.64,1)",
              color: i < litCount ? "#C9A84C" : "transparent",
              textShadow:
                i < litCount
                  ? "0 0 20px rgba(201,168,76,0.5)"
                  : "none",
              whiteSpace: char === " " ? "pre" : undefined,
            }}
          >
            {char}
          </span>
        ))}
      </div>

      {/* Subtitle */}
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 11,
          letterSpacing: "0.35em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.3)",
          opacity: phase === "sub" || phase === "out" ? 1 : 0,
          transform: phase === "sub" || phase === "out" ? "translateY(0)" : "translateY(10px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        {SUBTITLE}
      </p>

      {/* Progress bar */}
      <div
        style={{
          width: 80,
          height: 1,
          background: "rgba(255,255,255,0.08)",
          marginTop: 12,
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg,#C9A84C,#E8D580)",
            transform: `scaleX(${litCount / BRAND.length})`,
            transformOrigin: "left",
            transition: "transform 0.1s ease",
          }}
        />
      </div>

      <style>{`
        @keyframes flashSweep {
          from { background-position: 100% 0; }
          to   { background-position: -50% 0; }
        }
      `}</style>
    </div>
  );
}
