"use client";

import { useEffect, useRef, useCallback } from "react";
import { useActiveSection } from "@/context/ActiveSectionContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";
import { User, FolderCode, Layers, Briefcase, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// Map section IDs to Lucide icons
const sectionIcons: Record<string, LucideIcon> = {
  about: User,
  projects: FolderCode,
  stack: Layers,
  experience: Briefcase,
  contact: Mail,
};

export default function ScrollNav() {
  const { activeSection, heroInView } = useActiveSection();
  const reducedMotion = useReducedMotion();
  const progressRef = useRef<HTMLDivElement>(null);
  const ticking = useRef(false);

  const isVisible = !heroInView;

  const sectionIds = siteConfig.nav.map((item) => item.href.replace("#", ""));
  const activeIndex = sectionIds.indexOf(activeSection);

  // ── Section-aware scroll progress (direct DOM, no re-render) ─
  const computeFill = useCallback(() => {
    const progress = progressRef.current;
    if (!progress) return;

    const viewportTrigger = window.scrollY + window.innerHeight * 0.4;
    const sectionEls = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (sectionEls.length === 0) return;

    let currentIdx = -1;
    let partial = 0;

    for (let i = 0; i < sectionEls.length; i++) {
      const sec = sectionEls[i];
      const sectionTop = sec.offsetTop;
      const nextTop =
        i + 1 < sectionEls.length
          ? sectionEls[i + 1].offsetTop
          : document.documentElement.scrollHeight;
      if (viewportTrigger >= sectionTop) {
        currentIdx = i;
        const span = nextTop - sectionTop;
        partial = span > 0 ? Math.min(1, (viewportTrigger - sectionTop) / span) : 0;
      }
    }

    let pct = 0;
    if (currentIdx >= 0) {
      const total = sectionEls.length - 1;
      pct = total > 0 ? (currentIdx + partial * 0.9) / total : 0;
      pct = Math.min(1, Math.max(0, pct));
    }

    progress.style.height = `${pct * 100}%`;
  }, [sectionIds]);

  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        computeFill();
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial computation
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [computeFill]);

  return (
    <nav
      className={cn(
        "fixed left-7 top-1/2 z-50 -translate-y-1/2 hidden lg:flex flex-row items-center gap-3",
        reducedMotion
          ? isVisible
            ? "opacity-100"
            : "opacity-0 pointer-events-none"
          : "transition-all duration-500 ease-out",
        !reducedMotion &&
          (isVisible
            ? "opacity-100 translate-x-0"
            : "opacity-0 -translate-x-3 pointer-events-none")
      )}
      aria-label="Section navigation"
    >
      {/* Progress line - outside glass container, to the left */}
      <div className="relative flex flex-col items-center" style={{ height: '280px' }}>
        {/* Track line (inactive background) */}
        <div 
          className="absolute left-1/2 -translate-x-1/2 w-[2px] rounded-full bg-white/[0.08]"
          style={{ top: 0, bottom: 0 }}
        />
        {/* Progress fill */}
        <div 
          ref={progressRef}
          className={cn(
            "absolute left-1/2 -translate-x-1/2 w-[2px] rounded-full origin-top",
            reducedMotion ? "" : "transition-[height] duration-[400ms] ease-out"
          )}
          style={{
            height: '0%',
            top: 0,
            background: 'linear-gradient(to bottom, #a78bfa, #7c3aed)',
          }}
        />
      </div>

      {/* Glass container */}
      <div className="relative flex flex-col items-center rounded-xl side-nav-glass py-[14px] px-[10px]">
        {/* Logo — scrolls back to hero */}
        <a
          href="#hero"
          className="group relative flex items-center z-10 mb-2"
          aria-label="Back to top"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-150 text-text-primary group-hover:text-accent">
            <span className="font-heading text-[10px] font-bold leading-none">
              VS<span className="text-accent">.</span>
            </span>
          </div>

          {/* Label — slides in on hover */}
          <span
            className={cn(
              "absolute left-10 whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.15em] side-nav-glass",
              "opacity-0 pointer-events-none",
              "group-hover:opacity-100",
              reducedMotion ? "" : "transition-opacity duration-150",
              "text-text-secondary"
            )}
          >
            Home
          </span>
        </a>

        {/* Icon track */}
        <div className="relative flex flex-col items-center gap-[22px]">
          {siteConfig.nav.map((item, index) => {
            const sectionId = item.href.replace("#", "");
            const Icon = sectionIcons[sectionId];
            const isActive = activeSection === sectionId;
            const isPassed = activeIndex > index;

            return (
              <a
                key={item.href}
                href={item.href}
                className="group relative flex items-center z-10"
                aria-label={item.label}
                aria-current={isActive ? "true" : undefined}
              >
                {/* Icon container — 3 glow states */}
                <div
                  className={cn(
                    "flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-150",
                    isActive
                      ? "bg-accent/10 text-accent ring-1 ring-accent/30 shadow-[0_0_6px_rgba(139,92,246,0.25)]"
                      : isPassed
                        ? "bg-accent/10 text-accent opacity-80"
                        : "text-text-muted/30 opacity-35 group-hover:text-text-secondary"
                  )}
                >
                  {Icon && (
                    <Icon
                      size={16}
                      strokeWidth={isActive ? 2 : isPassed ? 1.75 : 1.5}
                    />
                  )}
                </div>

                {/* Label — slides in on hover */}
                <span
                  className={cn(
                    "absolute left-10 whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.15em] side-nav-glass",
                    "opacity-0 pointer-events-none",
                    "group-hover:opacity-100",
                    reducedMotion ? "" : "transition-opacity duration-150",
                    isActive ? "text-accent" : "text-text-secondary"
                  )}
                >
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
