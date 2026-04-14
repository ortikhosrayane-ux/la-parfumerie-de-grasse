"use client";

import { useEffect, useRef } from "react";

interface TrailDot {
  el: HTMLDivElement;
  x: number;
  y: number;
  size: number;
  created: number;
}

export default function MouseTrail() {
  const dotsRef = useRef<TrailDot[]>([]);
  const lastPos = useRef({ x: -999, y: -999 });
  const lastTime = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only on fine pointer devices (desktop)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const container = containerRef.current;
    if (!container) return;

    function onMove(e: MouseEvent) {
      const now = Date.now();
      // Throttle: max one dot every 45ms and min movement 10px
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (now - lastTime.current < 45 || dist < 10) return;

      lastTime.current = now;
      lastPos.current = { x: e.clientX, y: e.clientY };

      // Spawn 1–2 dots
      const count = Math.random() > 0.6 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        const size = 3 + Math.random() * 4; // 3–7px
        const el = document.createElement("div");
        el.className = "trail-dot";
        el.style.cssText = `
          width: ${size}px;
          height: ${size}px;
          left: ${e.clientX + (Math.random() - 0.5) * 8}px;
          top:  ${e.clientY + (Math.random() - 0.5) * 8}px;
          transform: translate(-50%,-50%);
          animation-duration: ${0.4 + Math.random() * 0.25}s;
          opacity: ${0.4 + Math.random() * 0.3};
        `;
        container.appendChild(el);

        // Cleanup after animation
        const dot = el;
        setTimeout(() => {
          if (dot.parentNode) dot.parentNode.removeChild(dot);
        }, 700);
      }
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99996,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    />
  );
}
