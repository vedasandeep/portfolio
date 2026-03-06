"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { siteConfig } from "@/data/siteConfig";

interface ActiveSectionContextType {
  activeSection: string;
  heroInView: boolean;
}

const ActiveSectionContext = createContext<ActiveSectionContextType>({
  activeSection: "",
  heroInView: true,
});

export function useActiveSection() {
  return useContext(ActiveSectionContext);
}

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState("");
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    // --- Active section observer (shared by Navbar + ScrollNav) ---
    const sectionIds = siteConfig.nav.map((item) =>
      item.href.replace("#", "")
    );

    const sectionEls = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const visibilityMap = new Map<string, number>();

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visibilityMap.set(id, entry.intersectionRatio);
          } else {
            visibilityMap.delete(id);
          }
        });

        let bestId = "";
        let bestRatio = 0;
        visibilityMap.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: "-15% 0px -25% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    sectionEls.forEach((el) => sectionObserver.observe(el));

    // --- Hero visibility observer (for ScrollNav show/hide) ---
    const heroEl = document.getElementById("hero");
    let heroObserver: IntersectionObserver | null = null;

    if (heroEl) {
      heroObserver = new IntersectionObserver(
        ([entry]) => {
          setHeroInView(entry.isIntersecting);
        },
        {
          threshold: 0.1,
        }
      );
      heroObserver.observe(heroEl);
    }

    return () => {
      sectionObserver.disconnect();
      heroObserver?.disconnect();
    };
  }, []);

  return (
    <ActiveSectionContext.Provider value={{ activeSection, heroInView }}>
      {children}
    </ActiveSectionContext.Provider>
  );
}
