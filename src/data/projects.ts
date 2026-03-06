export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  color: string; // accent color for the card gradient
}

export const projects: Project[] = [
  {
    id: "project-one",
    title: "Project One",
    description:
      "A full-stack application built with modern technologies, featuring real-time data processing and cloud-native architecture.",
    longDescription:
      "Designed and implemented a production-grade application with focus on performance, reliability, and clean system design. Built with a microservices architecture deployed on cloud infrastructure.",
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Azure"],
    image: "/images/projects/project-one.jpg",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/vedasandeep/project-one",
    featured: true,
    color: "#7C3AED",
  },
  {
    id: "project-two",
    title: "Project Two",
    description:
      "An interactive web platform that combines elegant UI design with robust backend infrastructure.",
    longDescription:
      "Engineered a platform focused on scalability and user experience. Implemented real-time features, optimized database queries, and designed a responsive interface that works across all devices.",
    tech: ["React", "Python", "FastAPI", "Redis", "Docker"],
    image: "/images/projects/project-two.jpg",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/vedasandeep/project-two",
    featured: true,
    color: "#3B82F6",
  },
  {
    id: "project-three",
    title: "Project Three",
    description:
      "A developer tool that streamlines workflows and automates repetitive tasks, improving team productivity.",
    longDescription:
      "Created a CLI and web-based tool for developers to automate common tasks. Features plugin architecture, configuration management, and integration with popular development tools.",
    tech: ["TypeScript", "Go", "gRPC", "MongoDB"],
    image: "/images/projects/project-three.jpg",
    githubUrl: "https://github.com/vedasandeep/project-three",
    featured: true,
    color: "#10B981",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
