"use client";

// 30 visible particles — fixed positions to avoid SSR/hydration mismatch.
// [left%, dur(s), delay(s), dx(vw), size(px), opacity]
const PARTICLES: [number, number, number, number, number, number][] = [
  [4,  12, 0,    2,  3, 0.55],
  [8,  9,  1.2, -2,  2, 0.40],
  [13, 15, 0.5,  3,  4, 0.60],
  [17, 11, 2.8, -1,  2, 0.35],
  [22, 14, 0.2,  2,  5, 0.65],
  [26, 10, 3.5, -2,  2, 0.30],
  [31, 16, 1.0,  4,  3, 0.50],
  [35, 13, 0.8, -3,  2, 0.38],
  [40, 11, 2.1,  2,  4, 0.55],
  [44, 15, 0.3, -2,  6, 0.70],
  [48, 12, 3.8,  3,  2, 0.32],
  [52, 14, 1.6, -2,  3, 0.48],
  [56, 11, 0.9,  2,  2, 0.35],
  [60, 13, 2.4, -3,  4, 0.58],
  [64, 16, 0.6,  2,  5, 0.62],
  [68, 10, 3.1, -3,  2, 0.30],
  [72, 14, 1.3,  3,  3, 0.52],
  [76, 12, 2.9, -2,  2, 0.38],
  [80, 15, 0.7,  4,  4, 0.60],
  [85, 11, 3.4, -2,  2, 0.28],
  [89, 13, 1.8,  2,  5, 0.65],
  [93, 15, 0.4,  3,  3, 0.45],
  [97, 12, 2.6, -1,  2, 0.32],
  [6,  14, 4.2, -3,  3, 0.42],
  [20, 11, 1.9,  2,  2, 0.36],
  [37, 16, 3.6,  1,  6, 0.72],
  [55, 10, 0.2, -2,  2, 0.30],
  [70, 13, 4.8,  3,  4, 0.55],
  [83, 15, 2.3, -2,  2, 0.38],
  [96, 11, 1.1,  1,  3, 0.48],
];

export default function ParticlesBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 1 }}
    >
      {PARTICLES.map(([left, dur, delay, dx, size, opacity], i) => (
        <span
          key={i}
          className="particle"
          style={
            {
              left: `${left}%`,
              bottom: "-4px",
              width: size,
              height: size,
              opacity,
              "--dur": `${dur}s`,
              "--delay": `${delay}s`,
              "--dx": `${dx}vw`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
