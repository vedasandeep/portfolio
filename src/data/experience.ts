export interface ExperienceItem {
  year: string;
  title: string;
  organization?: string;
  description: string;
  type: "work" | "education" | "achievement" | "project";
}

export const experience: ExperienceItem[] = [
  {
    year: "2026",
    title: "Building Portfolio & Open Source",
    description:
      "Designing and building a personal portfolio showcasing engineering projects. Contributing to open-source tools and exploring cloud-native architectures.",
    type: "project",
  },
  {
    year: "2025",
    title: "Deep Dive into Full-Stack Development",
    description:
      "Expanded skills across the full stack — frontend frameworks, backend APIs, database design, and cloud deployment. Built multiple production-grade projects.",
    type: "education",
  },
  {
    year: "2024",
    title: "Started Software Engineering Journey",
    description:
      "Began exploring programming, web development, and systems design. Built first projects and developed a passion for clean architecture and modern tooling.",
    type: "education",
  },
];
