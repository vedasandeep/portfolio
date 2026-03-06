"use client";

import SectionHeader from "@/components/layout/SectionHeader";
import FadeIn from "@/components/animations/FadeIn";
import { techStack } from "@/data/techStack";

export default function TechStack() {
  return (
    <section id="stack" className="py-32 md:py-40" aria-label="Tech stack">
      <div className="section-container">
        <FadeIn>
          <SectionHeader number="03" title="tech stack" />
        </FadeIn>

        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4 md:gap-12">
          {techStack.map((category, catIndex) => (
            <FadeIn key={category.title} delay={catIndex * 0.1}>
              <div>
                {/* Category header with colored dot */}
                <div className="mb-8 flex items-center gap-2.5">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: category.items[0]?.color || "#7C3AED",
                      boxShadow: `0 0 8px ${category.items[0]?.color || "#7C3AED"}40`,
                    }}
                  />
                  <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted">
                    {category.title}
                  </h3>
                </div>

                {/* Pill badges in flex-wrap */}
                <div className="flex flex-wrap gap-3">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="group flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm text-text-secondary transition-all duration-300 hover:text-text-primary cursor-default"
                      data-cursor="card"
                      style={{
                        borderColor: `${item.color}18`,
                        backgroundColor: `${item.color}08`,
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget;
                        el.style.borderColor = `${item.color}40`;
                        el.style.backgroundColor = `${item.color}12`;
                        el.style.boxShadow = `0 0 16px ${item.color}15`;
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget;
                        el.style.borderColor = `${item.color}18`;
                        el.style.backgroundColor = `${item.color}08`;
                        el.style.boxShadow = "none";
                      }}
                    >
                      {/* Small colored icon */}
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[9px] font-bold transition-transform duration-300 group-hover:scale-110"
                        style={{
                          backgroundColor: `${item.color}20`,
                          color: item.color,
                        }}
                      >
                        {item.icon}
                      </span>
                      <span className="text-xs font-medium">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
