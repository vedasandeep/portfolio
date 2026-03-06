"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "@/components/layout/SectionHeader";
import FadeIn from "@/components/animations/FadeIn";
import { experience } from "@/data/experience";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const lineRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !lineRef.current) return;

    const ctx = gsap.context(() => {
      // Animate the timeline line growing downward
      gsap.from(lineRef.current, {
        scaleY: 0,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: {
          trigger: lineRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1,
        },
      });

      // Animate each timeline dot scaling in
      dotsRef.current.forEach((dot) => {
        if (!dot) return;
        gsap.from(dot, {
          scale: 0,
          opacity: 0,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: dot,
            start: "top 85%",
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="experience" className="py-32 md:py-40" aria-label="Experience">
      <div className="section-container">
        <FadeIn>
          <SectionHeader number="04" title="experience" />
        </FadeIn>

        <div className="relative">
          {/* Timeline line (animated) */}
          <div
            ref={lineRef}
            className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-1/2 md:-translate-x-px"
          />

          <div className="flex flex-col gap-20">
            {experience.map((item, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="relative grid gap-4 pl-8 md:grid-cols-2 md:gap-12 md:pl-0">
                  {/* Timeline dot — animated scale-in */}
                  <div
                    ref={(el) => { dotsRef.current[index] = el; }}
                    className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg-primary shadow-[0_0_10px_rgba(139,92,246,0.3)] md:left-1/2 md:-translate-x-1/2"
                  />

                  {/* Year */}
                  <div className="flex md:justify-end md:pr-12">
                    <span className="font-mono text-sm text-accent neon-text-subtle">{item.year}</span>
                  </div>

                  {/* Content */}
                  <div className="md:pl-12" data-cursor="card">
                    <h3 className="font-heading text-lg font-semibold text-text-primary">
                      {item.title}
                    </h3>
                    {item.organization && (
                      <p className="mt-1 text-sm text-accent">{item.organization}</p>
                    )}
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
