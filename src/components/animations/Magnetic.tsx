"use client";

import { useRef, useCallback, useEffect } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export default function Magnetic({
  children,
  className,
  strength = 0.3,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    quickX.current = gsap.quickTo(ref.current, "x", {
      duration: 0.4,
      ease: "power3.out",
    });
    quickY.current = gsap.quickTo(ref.current, "y", {
      duration: 0.4,
      ease: "power3.out",
    });
  }, [reducedMotion]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reducedMotion || !ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      quickX.current?.(x * strength);
      quickY.current?.(y * strength);
    },
    [reducedMotion, strength]
  );

  const handleMouseLeave = useCallback(() => {
    if (reducedMotion) return;
    quickX.current?.(0);
    quickY.current?.(0);
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ willChange: "transform", display: "inline-block" }}
    >
      {children}
    </div>
  );
}
