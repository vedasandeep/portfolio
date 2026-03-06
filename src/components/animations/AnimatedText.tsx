"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  scrollTrigger?: boolean;
}

export default function AnimatedText({
  text,
  className,
  as: Tag = "span",
  delay = 0,
  scrollTrigger = true,
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const words = containerRef.current.querySelectorAll(".word");

    const ctx = gsap.context(() => {
      gsap.from(words, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        delay,
        ease: "power3.out",
        ...(scrollTrigger
          ? {
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 85%",
                once: true,
              },
            }
          : {}),
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, delay, scrollTrigger]);

  const words = text.split(" ");

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLHeadingElement>}
      className={className}
      style={{ overflow: "hidden" }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          className="word inline-block"
          style={{ marginRight: "0.25em" }}
        >
          {word}
        </span>
      ))}
    </Tag>
  );
}
