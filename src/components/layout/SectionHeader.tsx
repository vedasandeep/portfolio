"use client";

import TextReveal from "@/components/animations/TextReveal";
import RevealLine from "@/components/animations/RevealLine";

interface SectionHeaderProps {
  number: string;
  title: string;
}

export default function SectionHeader({ number, title }: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-baseline gap-4">
        <TextReveal
          as="span"
          className="font-mono text-xs text-accent/60"
          splitBy="char"
          stagger={0.03}
          delay={0.1}
        >
          {number}
        </TextReveal>
        <TextReveal
          as="h2"
          className="font-heading text-3xl font-semibold text-text-primary md:text-4xl"
          splitBy="word"
          stagger={0.08}
          delay={0.15}
        >
          {title}
        </TextReveal>
      </div>
      <RevealLine className="mt-4 w-16" delay={0.4} />
    </div>
  );
}
