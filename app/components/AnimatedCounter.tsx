"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number; // ms
  className?: string;
  decimals?: number;
}

export default function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  duration = 1200,
  className = "",
  decimals = 0,
}: Props) {
  const [display, setDisplay] = useState(0);
  const [rolling, setRolling] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || animated.current) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated.current) return;
        animated.current = true;
        obs.disconnect();

        setRolling(true);
        const start = Date.now();
        const factor = Math.pow(10, decimals);
        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(eased * value * factor) / factor);
          if (progress < 1) requestAnimationFrame(tick);
          else {
            setDisplay(value);
            setRolling(false);
          }
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, duration]);

  return (
    <span
      ref={ref}
      className={`${className} ${rolling ? "odometer-wrap" : ""}`}
      style={rolling ? { filter: "blur(0.5px)" } : {}}
    >
      {prefix}
      {decimals > 0 ? display.toFixed(decimals) : display}
      {suffix}
    </span>
  );
}
