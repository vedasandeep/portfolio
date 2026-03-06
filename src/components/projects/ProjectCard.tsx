"use client";

import TiltWrapper from "./TiltWrapper";
import type { Project } from "@/data/projects";
import { ArrowUpRight, Github } from "lucide-react";

interface BentoProjectCardProps {
  project: Project;
  index: number;
  featured?: boolean;
}

export default function ProjectCard({
  project,
  index,
  featured = false,
}: BentoProjectCardProps) {
  if (featured) {
    return <FeaturedCard project={project} index={index} />;
  }
  return <StandardCard project={project} index={index} />;
}

function FeaturedCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <TiltWrapper className="w-full" maxTilt={4} scale={1.01}>
      <article
        className="group relative grid overflow-hidden rounded-2xl border border-border bg-bg-secondary/50 transition-all duration-500 hover:border-accent/20 hover:-translate-y-1.5 md:grid-cols-[1.2fr_1fr]"
        data-cursor="card"
        style={
          {
            "--project-color": project.color,
          } as React.CSSProperties
        }
      >
        {/* Per-project hover glow */}
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            boxShadow: `0 0 40px ${project.color}15, 0 0 80px ${project.color}08`,
          }}
        />

        {/* Image area */}
        <div className="relative aspect-video overflow-hidden md:aspect-auto md:min-h-[380px]">
          {/* Gradient placeholder */}
          <div
            className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
            style={{
              background: `linear-gradient(135deg, ${project.color}15 0%, ${project.color}08 40%, transparent 70%)`,
            }}
          />
          {/* Project number watermark */}
          <div className="absolute bottom-4 left-6 font-heading text-[6rem] font-bold leading-none text-white/[0.03] md:text-[8rem]">
            {String(index + 1).padStart(2, "0")}
          </div>
          {/* Abstract shapes — gradient orb + ring */}
          <div className="flex h-full items-center justify-center">
            {/* Outer ring */}
            <div
              className="absolute h-36 w-36 rounded-full opacity-[0.06] transition-all duration-700 group-hover:opacity-[0.12] group-hover:scale-110 md:h-44 md:w-44"
              style={{
                border: `2px solid ${project.color}`,
              }}
            />
            {/* Inner gradient orb */}
            <div
              className="h-20 w-20 rounded-full opacity-20 blur-md transition-all duration-500 group-hover:opacity-50 group-hover:blur-sm group-hover:scale-110 md:h-28 md:w-28"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${project.color}, ${project.color}40 60%, transparent 100%)`,
              }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center p-6 md:p-10">
          {/* Featured badge */}
          <div className="mb-4 flex items-center gap-3">
            <span
              className="inline-block h-1 w-8 rounded-full"
              style={{ backgroundColor: project.color }}
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
              Featured Project
            </span>
          </div>

          <h3 className="font-heading text-2xl font-semibold text-text-primary md:text-3xl">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-text-secondary md:text-base">
            {project.longDescription}
          </p>

          {/* Tech Tags */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-bg-primary/50 px-3 py-1 text-xs text-text-secondary transition-all duration-200 hover:border-accent/20 hover:text-text-primary hover:shadow-[0_0_8px_rgba(139,92,246,0.3)]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="mt-8 flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:shadow-lg cursor-pointer"
                style={{ backgroundColor: project.color }}
              >
                Live Demo
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-text-secondary transition-all duration-300 hover:border-border-hover hover:text-text-primary cursor-pointer"
              >
                <Github size={14} />
                Source
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltWrapper>
  );
}

function StandardCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <TiltWrapper className="w-full" maxTilt={6} scale={1.02}>
      <article
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-secondary/50 transition-all duration-500 hover:border-accent/20 hover:-translate-y-1.5"
        data-cursor="card"
        style={
          {
            "--project-color": project.color,
          } as React.CSSProperties
        }
      >
        {/* Per-project hover glow */}
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            boxShadow: `0 0 30px ${project.color}12, 0 0 60px ${project.color}06`,
          }}
        />

        {/* Image area */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <div
            className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
            style={{
              background: `linear-gradient(160deg, ${project.color}12 0%, ${project.color}06 50%, transparent 80%)`,
            }}
          />
          {/* Number watermark */}
          <div className="absolute bottom-3 left-5 font-heading text-[5rem] font-bold leading-none text-white/[0.03]">
            {String(index + 1).padStart(2, "0")}
          </div>
          {/* Abstract shapes — gradient orb + ring */}
          <div className="flex h-full items-center justify-center">
            {/* Outer ring */}
            <div
              className="absolute h-24 w-24 rounded-full opacity-[0.06] transition-all duration-700 group-hover:opacity-[0.12] group-hover:scale-110"
              style={{
                border: `1.5px solid ${project.color}`,
              }}
            />
            {/* Inner gradient orb */}
            <div
              className="h-14 w-14 rounded-full opacity-15 blur-md transition-all duration-500 group-hover:opacity-45 group-hover:blur-sm group-hover:scale-110"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${project.color}, ${project.color}40 60%, transparent 100%)`,
              }}
            />
          </div>

          {/* Hover overlay links */}
          <div className="absolute inset-0 flex items-center justify-center gap-3 bg-bg-primary/60 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white transition-colors cursor-pointer"
                style={{ backgroundColor: project.color }}
              >
                Live
                <ArrowUpRight size={12} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/10 bg-bg-secondary/80 px-4 py-2 text-xs font-medium text-text-primary transition-colors cursor-pointer"
              >
                <Github size={12} />
                Code
              </a>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="mb-3 flex items-center gap-2">
            <span
              className="inline-block h-0.5 w-4 rounded-full"
              style={{ backgroundColor: project.color }}
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-text-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="font-heading text-xl font-semibold text-text-primary md:text-2xl">
            {project.title}
          </h3>

          <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
            {project.description}
          </p>

          {/* Tech Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-bg-primary/50 px-2.5 py-0.5 text-[11px] text-text-muted transition-all duration-200 hover:text-text-secondary hover:shadow-[0_0_8px_rgba(139,92,246,0.3)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </article>
    </TiltWrapper>
  );
}
