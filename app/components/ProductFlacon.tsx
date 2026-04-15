"use client";

import { useRef, useCallback, useEffect } from "react";
import FlaconIcon from "./FlaconIcon";
import type { Genre } from "@/lib/products";

interface Props {
  genre: Genre;
  productRef: string;
  isNew?: boolean;
  size?: number;
}

export default function ProductFlacon({ genre, productRef, isNew = false, size = 200 }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const isFinePntr = useRef(false);

  useEffect(() => {
    isFinePntr.current = window.matchMedia("(pointer: fine)").matches;
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePntr.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    target.current = {
      x: ((e.clientY - cy) / (rect.height / 2)) * -10,
      y: ((e.clientX - cx) / (rect.width / 2)) * 10,
    };
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (!isFinePntr.current) return;
    const wrap = wrapRef.current;
    if (!wrap) return;
    cancelAnimationFrame(rafRef.current);
    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * 0.12;
      current.current.y += (target.current.y - current.current.y) * 0.12;
      wrap.style.transform = `perspective(700px) rotateX(${current.current.x}deg) rotateY(${current.current.y}deg)`;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!isFinePntr.current) return;
    cancelAnimationFrame(rafRef.current);
    target.current = { x: 0, y: 0 };
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ease = () => {
      current.current.x *= 0.85;
      current.current.y *= 0.85;
      wrap.style.transform = `perspective(700px) rotateX(${current.current.x}deg) rotateY(${current.current.y}deg)`;
      if (Math.abs(current.current.x) > 0.05 || Math.abs(current.current.y) > 0.05) {
        rafRef.current = requestAnimationFrame(ease);
      } else {
        wrap.style.transform = "";
        current.current = { x: 0, y: 0 };
      }
    };
    rafRef.current = requestAnimationFrame(ease);
  }, []);

  const bgClass =
    genre === "homme"
      ? "from-slate-900 via-blue-950/30 to-slate-950"
      : genre === "femme"
        ? "from-rose-950/60 via-pink-950/30 to-slate-950"
        : "from-amber-950/50 via-stone-900 to-slate-950";

  return (
    <div
      className="relative select-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ cursor: "none" }}
    >
      {/* Background glow halo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.12) 0%, transparent 65%)",
          animation: "haloPulse 5s ease-in-out infinite",
        }}
        aria-hidden="true"
      />

      {/* Main container */}
      <div
        className={`relative bg-gradient-to-b ${bgClass} rounded-sm overflow-hidden border border-white/8 flex items-center justify-center`}
        style={{ padding: "60px 40px 30px" }}
      >
        {/* 3D tilt wrapper */}
        <div ref={wrapRef} style={{ transformStyle: "preserve-3d", display: "flex", flexDirection: "column", alignItems: "center" }}>
          {/* Floating + glowing bottle */}
          <div className="bottle-float-large bottle-glow-large">
            <FlaconIcon
              genre={genre}
              productRef={productRef}
              isNew={isNew}
              size={size}
            />
          </div>

          {/* Mirror reflection */}
          <div
            className="bottle-reflection"
            style={{ marginTop: -size * 0.12, height: size * 0.25, overflow: "hidden", width: size * 0.5 }}
            aria-hidden="true"
          >
            <FlaconIcon genre={genre} productRef={productRef} size={size} />
          </div>
        </div>

        {/* Oval surface glow */}
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: size * 0.55,
            height: 14,
            background: "radial-gradient(ellipse at center, rgba(255,255,255,0.22) 0%, transparent 70%)",
            filter: "blur(4px)",
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
