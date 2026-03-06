"use client";

import SectionHeader from "@/components/layout/SectionHeader";
import ProjectCard from "@/components/projects/ProjectCard";
import FadeIn from "@/components/animations/FadeIn";
import Parallax from "@/components/animations/Parallax";
import { featuredProjects } from "@/data/projects";

export default function Projects() {
  const [featured, ...rest] = featuredProjects;

  return (
    <section
      id="projects"
      className="relative py-32 overflow-hidden md:py-40"
      aria-label="Selected projects"
    >
      {/* Ambient glow with parallax */}
      <Parallax speed={-0.1} className="absolute inset-0 pointer-events-none">
        <div className="ambient-glow-projects" aria-hidden="true" />
      </Parallax>

      <div className="section-container relative z-10">
        <FadeIn>
          <SectionHeader number="02" title="selected work" />
        </FadeIn>

        {/* Bento Grid */}
        <div className="flex flex-col gap-6 md:gap-8">
          {/* Featured project — full width */}
          {featured && (
            <FadeIn>
              <ProjectCard project={featured} index={0} featured />
            </FadeIn>
          )}

          {/* Remaining projects — 2-column grid */}
          {rest.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 md:gap-8">
              {rest.map((project, index) => (
                <FadeIn key={project.id} delay={(index + 1) * 0.1}>
                  <ProjectCard project={project} index={index + 1} />
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
