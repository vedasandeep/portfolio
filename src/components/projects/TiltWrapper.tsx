"use client";

import { useRef, useCallback, useEffect, useState } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface TiltWrapperProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
  perspective?: number;
}

export default function TiltWrapper({
  children,
  className,
  maxTilt = 6,
  scale = 1.02,
  perspective = 1000,
}: TiltWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [isHovering, setIsHovering] = useState(false);

  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);
  const quickScale = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    quickX.current = gsap.quickTo(ref.current, "rotateY", {
      duration: 0.4,
      ease: "power2.out",
    });
    quickY.current = gsap.quickTo(ref.current, "rotateX", {
      duration: 0.4,
      ease: "power2.out",
    });
    quickScale.current = gsap.quickTo(ref.current, "scale", {
      duration: 0.3,
      ease: "power2.out",
    });
  }, [reducedMotion]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reducedMotion || !ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = (x - rect.width / 2) / (rect.width / 2);
      const centerY = (y - rect.height / 2) / (rect.height / 2);

      quickX.current?.(centerX * maxTilt);
      quickY.current?.(-centerY * maxTilt);

      // Move glare
      if (glareRef.current) {
        glareRef.current.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(124, 58, 237, 0.08) 0%, transparent 60%)`;
      }
    },
    [reducedMotion, maxTilt]
  );

  const handleMouseEnter = useCallback(() => {
    if (reducedMotion) return;
    setIsHovering(true);
    quickScale.current?.(scale);
  }, [reducedMotion, scale]);

  const handleMouseLeave = useCallback(() => {
    if (reducedMotion) return;
    setIsHovering(false);
    quickX.current?.(0);
    quickY.current?.(0);
    quickScale.current?.(1);

    if (glareRef.current) {
      glareRef.current.style.background = "transparent";
    }
  }, [reducedMotion]);

  return (
    <div
      style={{ perspective: `${perspective}px` }}
      className={className}
    >
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
        {/* Glare overlay */}
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0 z-10 rounded-2xl transition-opacity duration-300"
          style={{ opacity: isHovering ? 1 : 0 }}
        />
      </div>
    </div>
  );
}
