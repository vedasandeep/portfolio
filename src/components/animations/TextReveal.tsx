"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

interface TextRevealProps {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  splitBy?: "char" | "word" | "line";
  delay?: number;
  duration?: number;
  stagger?: number;
  scrollTrigger?: boolean;
  y?: number;
}

export default function TextReveal({
  children,
  className,
  as: Tag = "div",
  splitBy = "word",
  delay = 0,
  duration = 0.6,
  stagger = 0.04,
  scrollTrigger = true,
  y = 40,
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const targets = containerRef.current.querySelectorAll(".split-item");

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        stagger,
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
  }, [reducedMotion, delay, duration, stagger, y, scrollTrigger]);

  const renderSplit = () => {
    if (splitBy === "char") {
      return children.split("").map((char, i) => (
        <span
          key={i}
          className="split-item inline-block"
          style={{ whiteSpace: char === " " ? "pre" : undefined }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ));
    }

    if (splitBy === "word") {
      return children.split(" ").map((word, i) => (
        <span
          key={i}
          className="split-item inline-block"
          style={{ marginRight: "0.25em" }}
        >
          {word}
        </span>
      ));
    }

    // line split — just render the whole thing as one block
    return (
      <span className="split-item inline-block">{children}</span>
    );
  };

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLDivElement>}
      className={className}
      style={{ overflow: "hidden" }}
    >
      {renderSplit()}
    </Tag>
  );
}
