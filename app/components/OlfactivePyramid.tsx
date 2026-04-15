"use client";

import { useEffect, useRef, useState } from "react";

interface Row {
  label: string;
  notes: string[];
  color: string;
  delay: number;
}

export default function OlfactivePyramid({ rows }: { rows: Row[] }) {
  const [revealedRows, setRevealedRows] = useState<Set<number>>(new Set());
  const [poppedNotes, setPoppedNotes] = useState<Set<string>>(new Set());
  const ref = useRef<HTMLDivElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || triggered.current) return;
        triggered.current = true;
        obs.disconnect();

        rows.forEach((row, ri) => {
          setTimeout(() => {
            setRevealedRows((prev) => new Set([...prev, ri]));
            row.notes.forEach((_, ni) => {
              setTimeout(() => {
                setPoppedNotes((prev) => new Set([...prev, `${ri}-${ni}`]));
              }, ni * 60);
            });
          }, row.delay);
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={ref} className="space-y-4">
      {rows.map((row, ri) => (
        <div
          key={row.label}
          className="flex gap-3 items-start"
          style={{
            opacity: revealedRows.has(ri) ? 1 : 0,
            transform: revealedRows.has(ri) ? "translateX(0)" : "translateX(-16px)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}
        >
          <span className="text-white/25 text-[10px] w-24 shrink-0 uppercase tracking-wider pt-0.5">
            {row.label}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {row.notes.map((note, ni) => {
              const key = `${ri}-${ni}`;
              const popped = poppedNotes.has(key);
              return (
                <span
                  key={note}
                  className={`note-tag text-[11px] border border-white/10 px-2 py-0.5 ${row.color}${popped ? " pop" : " will-pop"}`}
                >
                  {note}
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
