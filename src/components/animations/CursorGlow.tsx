"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/*
  Dual-layer cursor glow + optimized per-character text brightening:
  ──────────────────────────────────────────────────────────────────
  Layer 1 — Ambient:   Soft, always-visible purple haze following the cursor.
  Layer 2 — Spotlight: Sharp, focused radial gradient on cards/interactive.

  Text mode — When hovering text elements:
    • Cursor glow (ambient) fades out
    • Characters near the cursor brighten to white with a soft glow
    • Creates a "flashlight over text" effect

  Performance optimizations vs. the original:
    1. Character positions cached on wrap — no getBoundingClientRect per frame
    2. Positions re-cached on scroll/resize (passive listeners), not every frame
    3. Dirty-checking: only write style when brightness bucket changes
    4. Throttled to ~30fps (every other frame) — CSS transition smooths it
    5. Debounced unwrap (150ms) to avoid thrash when cursor re-enters same el
*/

type CursorState = "idle" | "card" | "text";

// Characters that are too small/empty to wrap
const SKIP_CHARS = /^[\s\u00A0]$/;

// Brightness quantized into 8 buckets to reduce style writes
const BUCKETS = 8;

interface CachedChar {
  span: HTMLSpanElement;
  cx: number;
  cy: number;
  prevBucket: number; // -1 = unset
}

export default function CursorGlow() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const ambientRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const currentState = useRef<CursorState>("idle");
  const isVisible = useRef(false);

  // Per-character tracking
  const wrappedEl = useRef<HTMLElement | null>(null);
  const cachedChars = useRef<CachedChar[]>([]);
  const originalHTML = useRef<string>("");
  const mousePos = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);
  const frameCount = useRef(0);
  const unwrapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Smooth position tracking via gsap.quickTo
  const quickX = useRef<gsap.QuickToFunc | null>(null);
  const quickY = useRef<gsap.QuickToFunc | null>(null);

  // ── Cache character positions (called once on wrap + on scroll/resize) ──
  const cachePositions = useCallback(() => {
    const chars = cachedChars.current;
    for (let i = 0; i < chars.length; i++) {
      const rect = chars[i].span.getBoundingClientRect();
      chars[i].cx = rect.left + rect.width / 2;
      chars[i].cy = rect.top + rect.height / 2;
    }
  }, []);

  // ── Wrap text nodes into individual <span> per character ────
  const wrapCharacters = useCallback(
    (el: HTMLElement) => {
      // Already wrapped this element
      if (wrappedEl.current === el) return;

      // Cancel pending unwrap
      if (unwrapTimer.current) {
        clearTimeout(unwrapTimer.current);
        unwrapTimer.current = null;
      }

      // Clean up previous
      unwrapNow();

      // Save original
      originalHTML.current = el.innerHTML;
      wrappedEl.current = el;

      const chars: CachedChar[] = [];

      const walkAndWrap = (node: Node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent || "";
          if (!text) return;

          const frag = document.createDocumentFragment();
          for (const char of text) {
            if (SKIP_CHARS.test(char)) {
              frag.appendChild(document.createTextNode(char));
            } else {
              const span = document.createElement("span");
              span.textContent = char;
              span.style.cssText =
                "transition:color .15s ease-out,text-shadow .15s ease-out;display:inline";
              span.className = "cursor-char";
              chars.push({ span, cx: 0, cy: 0, prevBucket: -1 });
              frag.appendChild(span);
            }
          }
          node.parentNode?.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const children = Array.from(node.childNodes);
          for (const child of children) {
            walkAndWrap(child);
          }
        }
      };

      walkAndWrap(el);
      cachedChars.current = chars;

      // Cache positions once after wrapping
      cachePositions();
    },
    [cachePositions]
  );

  // ── Immediate unwrap (no debounce) ──────────────────────────
  const unwrapNow = useCallback(() => {
    if (wrappedEl.current && originalHTML.current) {
      wrappedEl.current.innerHTML = originalHTML.current;
    }
    wrappedEl.current = null;
    cachedChars.current = [];
    originalHTML.current = "";
  }, []);

  // ── Debounced unwrap — waits 150ms before restoring DOM ─────
  const unwrapDebounced = useCallback(() => {
    if (unwrapTimer.current) clearTimeout(unwrapTimer.current);
    unwrapTimer.current = setTimeout(() => {
      unwrapNow();
      unwrapTimer.current = null;
    }, 150);
  }, [unwrapNow]);

  // ── Update character brightness — throttled + dirty-checked ─
  const updateCharBrightness = useCallback(() => {
    const chars = cachedChars.current;
    if (chars.length === 0) return;

    const { x, y } = mousePos.current;
    const RADIUS = 110; // px — glow influence radius
    const INV_RADIUS = 1 / RADIUS;

    for (let i = 0; i < chars.length; i++) {
      const c = chars[i];
      const dx = c.cx - x;
      const dy = c.cy - y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const t = Math.max(0, 1 - dist * INV_RADIUS);

      // Quantize to bucket
      const bucket = t > 0.01 ? Math.round(t * BUCKETS) : 0;

      // Only write style if bucket changed
      if (bucket === c.prevBucket) continue;
      c.prevBucket = bucket;

      if (bucket > 0) {
        const bt = bucket / BUCKETS;
        const brightness = Math.round(180 + bt * 75);
        const glow = bt * 0.6;
        c.span.style.color = `rgb(${brightness},${brightness},${Math.round(brightness + bt * 5)})`;
        c.span.style.textShadow = `0 0 ${Math.round(glow * 12)}px rgba(255,255,255,${glow.toFixed(2)})`;
      } else {
        c.span.style.color = "";
        c.span.style.textShadow = "";
      }
    }
  }, []);

  // ── RAF loop — runs at ~30fps (every other frame) ───────────
  const startCharLoop = useCallback(() => {
    frameCount.current = 0;
    const loop = () => {
      frameCount.current++;
      // Only compute every other frame (~30fps)
      if (frameCount.current % 2 === 0) {
        updateCharBrightness();
      }
      rafId.current = requestAnimationFrame(loop);
    };
    rafId.current = requestAnimationFrame(loop);
  }, [updateCharBrightness]);

  const stopCharLoop = useCallback(() => {
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
      rafId.current = 0;
    }
  }, []);

  // ── Find the nearest text element ───────────────────────────
  const findTextElement = useCallback(
    (target: HTMLElement | null): HTMLElement | null => {
      if (!target) return null;

      let el: HTMLElement | null = target;
      while (el && el !== document.body) {
        if (el.getAttribute("data-cursor") === "text") return el;

        const tag = el.tagName;
        if (
          tag === "H1" || tag === "H2" || tag === "H3" ||
          tag === "H4" || tag === "H5" || tag === "H6" ||
          tag === "P" || tag === "LI"
        ) {
          if (el.textContent && el.textContent.trim().length > 2) {
            return el;
          }
        }
        el = el.parentElement;
      }
      return null;
    },
    []
  );

  // ── Detect what the cursor is hovering ──────────────────────
  const detectCursorState = useCallback(
    (target: HTMLElement | null): CursorState => {
      if (!target) return "idle";

      let el: HTMLElement | null = target;
      while (el && el !== document.body) {
        const attr = el.getAttribute("data-cursor");
        if (attr === "card") return "card";
        if (attr === "text") return "text";

        if (
          el.tagName === "BUTTON" ||
          el.tagName === "A" ||
          el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.getAttribute("role") === "button"
        ) {
          return "card";
        }

        el = el.parentElement;
      }

      // Second pass: auto-detect text elements
      el = target;
      while (el && el !== document.body) {
        const tag = el.tagName;
        if (
          tag === "H1" || tag === "H2" || tag === "H3" ||
          tag === "H4" || tag === "H5" || tag === "H6" ||
          tag === "P" || tag === "LI"
        ) {
          if (el.textContent && el.textContent.trim().length > 2) {
            return "text";
          }
        }
        el = el.parentElement;
      }

      return "idle";
    },
    []
  );

  // ── Apply state transitions ─────────────────────────────────
  const applyState = useCallback(
    (state: CursorState, target: HTMLElement | null) => {
      const spot = spotlightRef.current;
      const ambient = ambientRef.current;
      if (!spot || !ambient) return;

      const prevState = currentState.current;
      if (prevState === state && state !== "text") return;
      currentState.current = state;

      switch (state) {
        case "text": {
          const textEl = findTextElement(target);
          if (textEl) {
            wrapCharacters(textEl);
            startCharLoop();
          }

          // Fade out cursor glow
          gsap.to(ambient, { opacity: 0, duration: 0.2, ease: "power2.out" });
          gsap.to(spot, { opacity: 0, duration: 0.2, ease: "power2.out" });
          break;
        }

        case "card":
          stopCharLoop();
          unwrapDebounced();

          if (isVisible.current) {
            gsap.to(ambient, { opacity: 1, duration: 0.3, ease: "power2.out" });
          }

          gsap.to(spot, {
            width: 350,
            height: 350,
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
            onStart: () => {
              spot.style.background =
                "radial-gradient(circle at center, rgba(124,58,237,0.14) 0%, rgba(124,58,237,0.06) 35%, transparent 60%)";
              spot.style.filter = "blur(8px)";
            },
          });
          break;

        case "idle":
        default:
          stopCharLoop();
          unwrapDebounced();

          if (isVisible.current) {
            gsap.to(ambient, { opacity: 1, duration: 0.3, ease: "power2.out" });
          }

          gsap.to(spot, {
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
          });
          break;
      }
    },
    [findTextElement, wrapCharacters, unwrapDebounced, startCharLoop, stopCharLoop]
  );

  // ── Main effect ─────────────────────────────────────────────
  useEffect(() => {
    if (reducedMotion) return;

    const wrapper = wrapperRef.current;
    const ambient = ambientRef.current;
    const spotlight = spotlightRef.current;
    if (!wrapper || !ambient || !spotlight) return;

    quickX.current = gsap.quickTo(wrapper, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    quickY.current = gsap.quickTo(wrapper, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    gsap.set(ambient, { opacity: 0 });
    gsap.set(spotlight, { opacity: 0, width: 250, height: 250 });

    // Re-cache positions on scroll/resize (passive, no layout thrash)
    const handleRecache = () => {
      if (cachedChars.current.length > 0) {
        cachePositions();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      quickX.current?.(e.clientX);
      quickY.current?.(e.clientY);

      if (!isVisible.current) {
        isVisible.current = true;
        gsap.to(ambient, { opacity: 1, duration: 0.6, ease: "power2.out" });
      }

      const state = detectCursorState(e.target as HTMLElement | null);
      applyState(state, e.target as HTMLElement | null);
    };

    const handleMouseLeave = () => {
      isVisible.current = false;
      stopCharLoop();
      unwrapNow();
      gsap.to(ambient, { opacity: 0, duration: 0.4, ease: "power2.out" });
      gsap.to(spotlight, { opacity: 0, duration: 0.3, ease: "power2.out" });
      currentState.current = "idle";
    };

    const handleMouseEnter = () => {
      if (isVisible.current) return;
      isVisible.current = true;
      gsap.to(ambient, { opacity: 1, duration: 0.4, ease: "power2.out" });
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;

      mousePos.current = { x: touch.clientX, y: touch.clientY };
      quickX.current?.(touch.clientX);
      quickY.current?.(touch.clientY);

      if (!isVisible.current) {
        isVisible.current = true;
        gsap.to(ambient, { opacity: 1, duration: 0.6, ease: "power2.out" });
      }

      const target = document.elementFromPoint(
        touch.clientX,
        touch.clientY
      ) as HTMLElement | null;
      const state = detectCursorState(target);
      applyState(state, target);
    };

    const handleTouchEnd = () => {
      isVisible.current = false;
      stopCharLoop();
      unwrapNow();
      gsap.to(ambient, { opacity: 0, duration: 0.5, ease: "power2.out" });
      gsap.to(spotlight, { opacity: 0, duration: 0.4, ease: "power2.out" });
      currentState.current = "idle";
    };

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("touchmove", handleTouchMove, { passive: true });
    document.addEventListener("touchend", handleTouchEnd);
    window.addEventListener("scroll", handleRecache, { passive: true });
    window.addEventListener("resize", handleRecache, { passive: true });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("scroll", handleRecache);
      window.removeEventListener("resize", handleRecache);
      stopCharLoop();
      unwrapNow();
      if (unwrapTimer.current) clearTimeout(unwrapTimer.current);
    };
  }, [reducedMotion, detectCursorState, applyState, stopCharLoop, unwrapNow, cachePositions]);

  if (reducedMotion) return null;

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none fixed top-0 left-0 z-[9999]"
      style={{ willChange: "transform" }}
      aria-hidden="true"
    >
      {/* Layer 1 — Ambient: soft, always-visible haze */}
      <div
        ref={ambientRef}
        className="absolute rounded-full"
        style={{
          width: 200,
          height: 200,
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(124,58,237,0.08) 0%, rgba(124,58,237,0.03) 45%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Layer 2 — Spotlight: sharp, contextual glow (like TiltWrapper glare) */}
      <div
        ref={spotlightRef}
        className="absolute rounded-full"
        style={{
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle at center, rgba(124,58,237,0.14) 0%, rgba(124,58,237,0.06) 35%, transparent 60%)",
          filter: "blur(8px)",
          willChange: "width, height, opacity",
        }}
      />
    </div>
  );
}
