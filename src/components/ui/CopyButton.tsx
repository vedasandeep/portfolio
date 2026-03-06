"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Check } from "lucide-react";

type Props = {
  textToCopy: string;
  ariaLabel?: string;
  onCopy?: () => void;
};

export default function CopyButton({
  textToCopy,
  ariaLabel = "Copy email",
  onCopy,
}: Props) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  async function handleCopy() {
    console.debug("CopyButton: attempt copy", textToCopy);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
        console.debug("CopyButton: navigator.clipboard.writeText succeeded");
      } else {
        const ta = document.createElement("textarea");
        ta.value = textToCopy;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }

      setCopied(true);
      console.debug("CopyButton: setCopied(true)");
      onCopy?.();
      timeoutRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      console.error("copy failed", err);
    }
  }

  return (
    <button
      type="button"
      onPointerDown={() => console.debug("CopyButton: pointerdown")}
      onClick={handleCopy}
      aria-label={ariaLabel}
      className="copy-btn relative inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/6 bg-bg-secondary/40 text-text-muted transition"
      style={{ zIndex: 50 }}
    >
      {copied ? (
        <Check size={16} className="text-accent" aria-hidden />
      ) : (
        <Copy size={16} aria-hidden />
      )}

      <span className="copy-tooltip" role="status" aria-hidden>
        {copied ? "Copied ✓" : "Copy email"}
      </span>
    </button>
  );
}
