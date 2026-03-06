"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // negative = slower, positive = faster
  direction?: "vertical" | "horizontal";
}

export default function Parallax({
  children,
  className,
  speed = -0.2,
  direction = "vertical",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const ctx = gsap.context(() => {
      const movement = speed * 100;

      gsap.to(ref.current, {
        [direction === "vertical" ? "yPercent" : "xPercent"]: movement,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, [reducedMotion, speed, direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
