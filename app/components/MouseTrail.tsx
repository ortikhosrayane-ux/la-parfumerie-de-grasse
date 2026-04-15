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
      // Throttle: one dot per 60ms minimum, min 14px movement
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      if (now - lastTime.current < 60 || dx * dx + dy * dy < 196) return;

      lastTime.current = now;
      lastPos.current = { x: e.clientX, y: e.clientY };

      // Max 20 dots in DOM at once
      if (container!.childElementCount >= 20) return;

      const size = 2 + Math.random() * 3; // 2–5px (smaller)
      const el = document.createElement("div");
      el.className = "trail-dot";
      el.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX}px;top:${e.clientY}px;transform:translate(-50%,-50%);opacity:${0.35 + Math.random() * 0.25};`;
      container!.appendChild(el);
      setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 500);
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
