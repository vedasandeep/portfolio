"use client";

import { useState } from "react";
import SectionHeader from "@/components/layout/SectionHeader";
import FadeIn from "@/components/animations/FadeIn";
import Magnetic from "@/components/animations/Magnetic";
import { siteConfig } from "@/data/siteConfig";
import { Github, Linkedin, Twitter, FileText, Copy, Check } from "lucide-react";

const cards = [
  {
    href: siteConfig.socials.github,
    icon: Github,
    label: "GitHub",
    description: "Projects & experiments",
  },
  {
    href: siteConfig.socials.linkedin,
    icon: Linkedin,
    label: "LinkedIn",
    description: "Professional profile",
  },
  {
    href: siteConfig.socials.twitter,
    icon: Twitter,
    label: "X",
    description: "Tech thoughts",
  },
  {
    href: "/resume.pdf",
    icon: FileText,
    label: "Resume",
    description: "Download CV",
  },
];

function ContactCard({
  href,
  icon: Icon,
  label,
  description,
}: {
  href: string;
  icon: typeof Github;
  label: string;
  description: string;
}) {
  return (
    <Magnetic strength={0.2}>
      <a
        href={href}
        target={label === "Resume" ? "_blank" : undefined}
        rel="noopener noreferrer"
        className="group flex flex-col rounded-xl border border-white/20 bg-bg-secondary/60 p-5 transition-all duration-200 hover:scale-[1.02] hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)]"
      >
        <Icon
          size={20}
          className="text-text-muted transition-colors duration-200 group-hover:text-accent"
        />
        <span className="mt-3 font-heading text-sm font-semibold text-text-primary">
          {label}
        </span>
        <span className="mt-1 text-sm text-text-muted">
          {description}
        </span>
      </a>
    </Magnetic>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(siteConfig.email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = siteConfig.email;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden md:py-40"
      aria-label="Contact"
    >
      {/* Ambient glow */}
      <div className="ambient-glow-contact" aria-hidden="true" />

      <div className="section-container relative z-10">
        <FadeIn>
          <SectionHeader number="05" title="contact" />
        </FadeIn>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Left — text + email */}
          <FadeIn delay={0.1}>
            <div data-cursor="text" className="space-y-6">
              <p className="font-heading text-2xl font-semibold leading-snug text-text-primary md:text-3xl">
                Let&apos;s build something interesting.
              </p>
              <p className="text-base leading-relaxed text-text-secondary">
                If you&apos;d like to collaborate, discuss systems, or explore interesting ideas, feel free to reach out.
              </p>

              {/* Status badge */}
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm text-text-muted">
                  Open to opportunities
                </span>
              </div>

              {/* Email with copy icon */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group relative inline-block text-xl font-semibold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent transition-opacity duration-200 hover:opacity-90"
                  >
                    {siteConfig.email}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-purple-400 transition-all duration-300 group-hover:w-full" />
                  </a>
                  {/* Copy button (uses tooltip + accessible aria-live below) */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={handleCopy}
                      aria-label="Copy email"
                      className="copy-btn relative inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/6 bg-bg-secondary/40 text-text-muted transition"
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
                  </div>
                </div>
                {/* screen reader announcement */}
                <div aria-live="polite" className="sr-only">
                  {copied ? "Copied" : ""}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right — contact cards */}
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-2 gap-4 max-w-md" data-cursor="card">
              {cards.map((card) => (
                <ContactCard key={card.label} {...card} />
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
