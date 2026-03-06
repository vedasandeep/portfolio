"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface RevealLineProps {
  className?: string;
  direction?: "left" | "right" | "center";
  delay?: number;
  color?: string;
}

export default function RevealLine({
  className,
  direction = "left",
  delay = 0,
  color,
}: RevealLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const origin =
      direction === "left"
        ? "left center"
        : direction === "right"
          ? "right center"
          : "center center";

    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        scaleX: 0,
        transformOrigin: origin,
        duration: 1,
        delay,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 90%",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, [reducedMotion, direction, delay]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        height: "1px",
        background: color || "rgba(124, 58, 237, 0.3)",
        boxShadow: color ? "none" : "0 0 8px rgba(124, 58, 237, 0.2), 0 0 16px rgba(124, 58, 237, 0.08)",
      }}
    />
  );
}
