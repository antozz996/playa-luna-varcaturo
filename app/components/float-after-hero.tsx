"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Hides the floating booking button while the hero booking actions (home) or the page hero
 * (service pages) are on screen, so the button never covers or duplicates them.
 */
export function FloatAfterHero({ children }: { children: ReactNode }) {
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const hero = document.querySelector(".hero-actions") ?? document.querySelector(".service-hero, .hero, .events-hero-v2, .wedding-hero-v2");
    if (!hero) {
      const show = window.setTimeout(() => setHeroVisible(false), 0);
      return () => window.clearTimeout(show);
    }
    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="float-after-hero" data-hidden={heroVisible} inert={heroVisible ? true : undefined}>
      {children}
    </div>
  );
}
