"use client";

import SectionHeader from "@/components/layout/SectionHeader";
import FadeIn from "@/components/animations/FadeIn";

export default function About() {
  return (
    <section id="about" className="py-32 md:py-40" aria-label="About me">
      <div className="section-container">
        <FadeIn>
          <SectionHeader number="01" title="about" />
        </FadeIn>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Visual — abstract terminal / identity card */}
          <FadeIn delay={0.1}>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-border bg-bg-secondary/50" data-cursor="card">
                {/* Terminal header */}
                <div className="flex items-center gap-2 border-b border-border px-5 py-3">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/50" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/50" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/50" />
                  <span className="ml-3 font-mono text-[10px] text-text-muted">
                    about.json
                  </span>
                </div>

                {/* JSON-style content */}
                <div className="p-7 font-mono text-xs leading-loose md:text-sm">
                  <p className="text-text-muted">{"{"}</p>
                  <p className="pl-4">
                    <span className="text-accent">&quot;name&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-emerald-400/80">&quot;Veda Sandeep&quot;</span>
                    <span className="text-text-muted">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-accent">&quot;role&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-emerald-400/80">&quot;Software Engineer&quot;</span>
                    <span className="text-text-muted">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-accent">&quot;location&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-emerald-400/80">&quot;India&quot;</span>
                    <span className="text-text-muted">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-accent">&quot;focus&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-emerald-400/80">&quot;Full-Stack Engineering&quot;</span>
                    <span className="text-text-muted">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-accent">&quot;learning&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-emerald-400/80">&quot;Distributed Systems&quot;</span>
                    <span className="text-text-muted">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-accent">&quot;interests&quot;</span>
                    <span className="text-text-muted">: [</span>
                  </p>
                  <p className="pl-8">
                    <span className="text-amber-400/80">&quot;Systems Design&quot;</span>
                    <span className="text-text-muted">,</span>
                  </p>
                  <p className="pl-8">
                    <span className="text-amber-400/80">&quot;Cloud Architecture&quot;</span>
                    <span className="text-text-muted">,</span>
                  </p>
                  <p className="pl-8">
                    <span className="text-amber-400/80">&quot;Open Source&quot;</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-text-muted">],</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-accent">&quot;status&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-emerald-400/80">&quot;Always building&quot;</span>
                    <span className="text-text-muted">,</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-accent">&quot;available&quot;</span>
                    <span className="text-text-muted">: </span>
                    <span className="text-blue-400">true</span>
                  </p>
                  <p className="text-text-muted">{"}"}</p>
                </div>
              </div>

              {/* Decorative glow behind */}
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-accent/[0.12] blur-[120px]" />
            </div>
          </FadeIn>

          {/* Text */}
          <FadeIn delay={0.2}>
            <div className="flex flex-col justify-center" data-cursor="text">
              {/* Block 1 — Builder mindset */}
              <div>
                <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
                  The builder
                </p>
                <p className="text-lg leading-relaxed text-text-secondary">
                  I like taking things apart to understand how they work, then
                  putting them back together — better. Whether it&apos;s a web app,
                  a backend service, or a cloud deployment pipeline, I care about
                  the craft. Clean abstractions, thoughtful APIs, systems that
                  don&apos;t break at 3 AM.
                </p>
              </div>

              {/* Block 2 — What I'm exploring */}
              <div className="mt-8">
                <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
                  What I&apos;m exploring
                </p>
                <p className="text-lg leading-relaxed text-text-secondary">
                  Right now I&apos;m deep into distributed systems, cloud-native
                  architecture, and the intersection of developer tooling and AI.
                  When I&apos;m not writing code, I&apos;m reading about system
                  design patterns or contributing to projects I find interesting.
                </p>
              </div>

              {/* Currently exploring tags */}
              <div className="mt-8">
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
                  Currently into
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Cloud Architecture",
                    "System Design",
                    "Open Source",
                    "AI/ML",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-bg-secondary/50 px-3.5 py-1.5 text-xs text-text-secondary transition-colors duration-200 hover:border-accent/20 hover:text-text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
