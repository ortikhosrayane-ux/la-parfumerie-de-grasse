"use client";

import { useEffect, useRef, useCallback } from "react";

const KONAMI = [
  "ArrowUp","ArrowUp","ArrowDown","ArrowDown",
  "ArrowLeft","ArrowRight","ArrowLeft","ArrowRight",
  "b","a",
];

const BOTTLE_EMOJI = ["🌸", "✨", "💛", "🥀", "🌿", "🪷"];

export default function KonamiEgg() {
  const seq = useRef<string[]>([]);

  const launch = useCallback(() => {
    const container = document.createElement("div");
    container.style.cssText = `
      position: fixed; inset: 0; pointer-events: none; z-index: 99999;
      overflow: hidden;
    `;
    document.body.appendChild(container);

    for (let i = 0; i < 40; i++) {
      const el = document.createElement("span");
      const emoji = BOTTLE_EMOJI[Math.floor(Math.random() * BOTTLE_EMOJI.length)];
      const x = Math.random() * 100;
      const delay = Math.random() * 1200;
      const dur = 1800 + Math.random() * 1200;
      const size = 20 + Math.random() * 24;
      el.textContent = emoji;
      el.style.cssText = `
        position: absolute;
        left: ${x}vw;
        top: -60px;
        font-size: ${size}px;
        animation: konamiFall ${dur}ms ease-in ${delay}ms forwards;
        opacity: 0;
      `;
      container.appendChild(el);
    }

    setTimeout(() => container.remove(), 4000);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      seq.current.push(e.key);
      if (seq.current.length > KONAMI.length) seq.current.shift();
      if (seq.current.join(",") === KONAMI.join(",")) {
        seq.current = [];
        launch();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [launch]);

  return null;
}
