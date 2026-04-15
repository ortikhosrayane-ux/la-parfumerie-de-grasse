"use client";

import { useEffect } from "react";

/**
 * Global scroll-reveal engine.
 * Observes every .reveal, .reveal-stagger, and .title-reveal-line element
 * and adds .visible when they enter the viewport.
 * Import once in layout — works across all pages without converting them to client components.
 */
export default function ScrollRevealInit() {
  useEffect(() => {
    const selectors = ".reveal, .reveal-stagger, .title-reveal-line, .flip-in, .section-sep, .star-lit-group";
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selectors));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            // Animate stars inside review cards
            const stars = entry.target.querySelectorAll<HTMLElement>(".star-lit");
            stars.forEach((s, i) => {
              setTimeout(() => s.classList.add("animate"), i * 120);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));

    // Re-observe on route changes (soft navigation in Next.js)
    // by using MutationObserver to pick up new elements
    const mutObs = new MutationObserver(() => {
      const newEls = Array.from(document.querySelectorAll<HTMLElement>(
        `${selectors}:not(.visible)`
      ));
      newEls.forEach((el) => observer.observe(el));
    });
    mutObs.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutObs.disconnect();
    };
  }, []);

  return null;
}
