"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { siteConfig } from "@/data/siteConfig";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Magnetic from "@/components/animations/Magnetic";
import Parallax from "@/components/animations/Parallax";
import DotGrid from "@/components/animations/DotGrid";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const nameLineRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !nameLineRef.current) return;

    const chars = nameLineRef.current.querySelectorAll(".char");

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      // Set initial states
      gsap.set(chars, { opacity: 0, y: 80, rotateX: -90 });
      gsap.set(
        [
          roleRef.current,
          taglineRef.current,
          descRef.current,
          ctaRef.current,
          scrollRef.current,
        ],
        { opacity: 0, y: 30 }
      );

      // Stagger character reveal for name
      tl.to(chars, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.03,
        delay: 0.2,
      })
        .to(
          roleRef.current,
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.5"
        )
        .to(
          taglineRef.current,
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.3"
        )
        .to(
          descRef.current,
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.3"
        )
        .to(
          ctaRef.current,
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.2"
        );

      tl.to(
        scrollRef.current,
        { opacity: 1, y: 0, duration: 0.5 },
        "-=0.2"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Split name into characters for animation
  const renderCharacters = (text: string, colorClass: string) => {
    return text.split("").map((char, i) => (
      <span
        key={`${text}-${i}`}
        className={`char inline-block ${colorClass}`}
        style={{ transformOrigin: "bottom center" }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen flex-col justify-center"
      aria-label="Introduction"
    >
      {/* No top padding — navbar is fixed and overlays the hero */}

      {/* Interactive dot grid */}
      <DotGrid
        className="absolute inset-0 z-[1]"
        gap={32}
        dotSize={1.5}
        baseOpacity={0.06}
        hoverOpacity={0.55}
        hoverRadius={160}
      />

      {/* Ambient glows with parallax */}
      <Parallax speed={-0.15} className="absolute inset-0 pointer-events-none">
        <div className="ambient-glow-hero" aria-hidden="true" />
      </Parallax>
      <Parallax speed={0.1} className="absolute inset-0 pointer-events-none">
        <div className="ambient-glow-hero-right" aria-hidden="true" />
      </Parallax>

      <div className="section-container relative z-10 pt-20 lg:pt-0">
        <div className="mx-auto max-w-3xl text-center">
          {/* Role Label */}
          <p
            ref={roleRef}
            className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent neon-text-subtle md:text-sm"
          >
            &lt;{siteConfig.role} /&gt;
          </p>

          {/* Name — character-level animation */}
          <h1
            ref={nameLineRef}
            className="font-heading text-[clamp(2.75rem,8vw,5.5rem)] font-bold leading-[1.05] tracking-tight"
            data-cursor="text"
            style={{
              perspective: "600px",
              textShadow: "0 0 25px rgba(139,92,246,0.35)",
            }}
          >
            <span className="block">
              {renderCharacters(siteConfig.firstName, "text-text-primary")}
            </span>
            <span className="block">
              {renderCharacters(siteConfig.lastName, "accent-gradient-text")}
            </span>
          </h1>

          {/* Tagline — bigger and more prominent */}
          <p
            ref={taglineRef}
            className="mt-5 font-heading text-2xl italic text-text-primary/80 md:text-3xl"
          >
            {siteConfig.tagline}
          </p>

          {/* Description — split for rhythm */}
          <div
            ref={descRef}
            className="mt-4 mx-auto max-w-lg text-base leading-relaxed text-text-secondary md:text-lg"
          >
            <p>
              I build for the web and the cloud — from pixel-perfect
              interfaces to the infrastructure behind them.
            </p>
            <p className="mt-3">
              Always learning. Always shipping.
              </p>
            </div>

            {/* CTAs */}
            <div ref={ctaRef} className="mt-7 flex flex-wrap justify-center items-center gap-4">
              <Magnetic strength={0.25}>
                <a
                  href="#projects"
                  className="group neon-btn flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white cursor-pointer transition-transform duration-300 hover:scale-[1.03]"
                >
                  View Projects
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href="#contact"
                  className="group neon-outline-btn flex items-center gap-2 rounded-full border px-7 py-3.5 text-sm font-medium text-text-secondary hover:text-text-primary cursor-pointer transition-transform duration-300 hover:scale-[1.03]"
                >
                  Say Hello
                </a>
              </Magnetic>
            </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a
          href="#about"
          className="group flex flex-col items-center gap-2 text-text-muted transition-colors duration-300 hover:text-accent scroll-indicator-pulse"
          aria-label="Scroll down"
        >
          <span className="text-xs uppercase tracking-widest font-mono">Scroll</span>
          <ArrowDown size={16} className="scroll-arrow-animate" />
        </a>
      </div>
    </section>
  );
}
