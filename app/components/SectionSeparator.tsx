"use client";

import { useEffect, useRef } from "react";

export default function SectionSeparator() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="section-sep my-0 px-6 max-w-7xl mx-auto w-full">
      <div className="section-sep-line" />
      <div className="section-sep-spark" />
    </div>
  );
}
