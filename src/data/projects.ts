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
    title: "AI-Enabled Traffic Surveillance Framework",
    description:
      "An AI-powered traffic monitoring system that analyzes surveillance footage to detect pedestrian safety risks and unusual traffic behavior using computer vision.",
    longDescription:
      "A computer vision surveillance system that analyzes traffic camera feeds to detect pedestrian safety risks and anomalous traffic behavior using AI-based risk prediction",
    tech: ["Python", "TensorFlow", "OpenCV", "Flask", "YOLOv8"],
    image: "/images/projects/project-one.jpg",
    liveUrl: "",
    githubUrl: "https://github.com/vedasandeep/ai-surveillance",
    featured: true,
    color: "#7C3AED",
  },
  {
    id: "project-two",
    title: "LedgerFlow",
    description:
      "A full-stack digital billing and retail operations platform that automates payments, invoicing, inventory tracking, and financial reporting for small businesses.",
    longDescription:
      "LedgerFlow is an end-to-end billing and financial operations platform designed for retail businesses. The system models a complete commerce and payment lifecycle including product catalog management, order processing, payment gateway integration, automated invoice generation, and financial ledger tracking. It integrates Razorpay for secure payment processing with webhook verification and idempotent transaction handling. The platform also provides role-based access control, audit logging, settlement reconciliation, and predictive inventory analytics based on historical sales data.",
    "tech": [
    "Next.js",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Prisma",
    "JWT",
  ],
    image: "/images/projects/project-two.jpg",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/vedasandeep/project-two",
    featured: true,
    color: "#3B82F6",
  },
  {
    id: "project-three",
    title: "Execute – CSV Reminder Tool",
description:
  "Execute is a productivity utility designed to bridge the gap between structured data and daily execution.Converts scheduled tasks or events and converts them into actionable reminders.",

longDescription:
  "Execute is a productivity utility designed to bridge the gap between structured data and daily execution. The tool reads CSV files containing scheduled tasks or events and converts them into actionable reminders. It enables users to automate routine tracking, organize recurring activities, and stay consistent without manually managing reminders. Built with a simple workflow that parses data, schedules tasks, and surfaces daily notifications.",

tech: ["React","Node.js", "JavaScript", "CSV Parsing"],
    image: "/images/projects/project-three.jpg",
    githubUrl: "https://github.com/vedasandeep/project-three",
    featured: true,
    color: "#10B981",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
