"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/siteConfig";
import { useActiveSection } from "@/context/ActiveSectionContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { activeSection, heroInView } = useActiveSection();
  const reducedMotion = useReducedMotion();

  // Scroll-direction tracking
  const [scrollingUp, setScrollingUp] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  // Hover-trigger zone at top of viewport
  const [hoverTop, setHoverTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;

        // Only change direction if we've scrolled more than a small threshold
        // to avoid jitter from tiny scroll amounts
        if (delta < -5) {
          setScrollingUp(true);
        } else if (delta > 5) {
          setScrollingUp(false);
        }

        lastScrollY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mouse hover trigger zone — top 60px of viewport
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      // Only trigger when hero is NOT in view (i.e., sidebar is showing)
      if (heroInView) return;
      setHoverTop(e.clientY <= 60);
    },
    [heroInView]
  );

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  // Reset hoverTop when we go back to hero
  useEffect(() => {
    if (heroInView) setHoverTop(false);
  }, [heroInView]);

  // Determine visibility:
  //   - Always visible during hero
  //   - Past hero: visible only if scrolling up OR hovering top zone
  const showNavbar = heroInView || scrollingUp || hoverTop;

  return (
    <>
      {/* Fixed top bar — no glass, no pill, fully transparent */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          reducedMotion
            ? showNavbar
              ? "opacity-100"
              : "opacity-0 pointer-events-none"
            : "transition-all duration-400 ease-out",
          !reducedMotion &&
            (showNavbar
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-full pointer-events-none")
        )}
      >
        <nav
          className="section-container flex items-center justify-between py-5"
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo — left */}
          <a
            href="#"
            className="font-heading text-sm font-bold text-text-primary transition-colors hover:text-text-primary/80"
            aria-label="Home"
          >
            VS<span className="text-accent">.</span>
          </a>

          {/* Desktop Links — right */}
          <div className="hidden items-center gap-8 md:flex">
            {siteConfig.nav.map((item) => {
              const isActive =
                activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-sm transition-colors duration-300",
                    isActive
                      ? "text-text-primary"
                      : "text-text-muted hover:text-text-primary"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Mobile Toggle */}
          <button
            className="flex items-center justify-center rounded-full p-2 text-text-secondary transition-colors hover:text-text-primary md:hidden cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col items-center justify-center bg-bg-primary/95 backdrop-blur-lg md:hidden",
          "transition-all duration-300",
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <nav
          className="flex flex-col items-center gap-8"
          aria-label="Mobile navigation"
        >
          {siteConfig.nav.map((item) => {
            const isActive =
              activeSection === item.href.replace("#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "text-2xl font-heading font-medium transition-colors hover:text-accent",
                  isActive ? "text-accent" : "text-text-primary"
                )}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </>
  );
}
