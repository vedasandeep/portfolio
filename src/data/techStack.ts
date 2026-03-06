export interface TechItem {
  name: string;
  icon: string;
  color: string;
}

export interface TechCategory {
  title: string;
  items: TechItem[];
}

export const techStack: TechCategory[] = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: "Re", color: "#61DAFB" },
      { name: "Next.js", icon: "Nx", color: "#FFFFFF" },
      { name: "TypeScript", icon: "Ts", color: "#3178C6" },
      { name: "Tailwind CSS", icon: "Tw", color: "#06B6D4" },
      { name: "HTML/CSS", icon: "Ht", color: "#E34F26" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: "Nd", color: "#339933" },
      { name: "Python", icon: "Py", color: "#3776AB" },
      { name: "Express", icon: "Ex", color: "#FFFFFF" },
      { name: "FastAPI", icon: "Fa", color: "#009688" },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "Azure", icon: "Az", color: "#0078D4" },
      { name: "Docker", icon: "Dk", color: "#2496ED" },
      { name: "Git", icon: "Gt", color: "#F05032" },
      { name: "Linux", icon: "Lx", color: "#FCC624" },
      { name: "CI/CD", icon: "Ci", color: "#7C3AED" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL", icon: "Pg", color: "#4169E1" },
      { name: "MongoDB", icon: "Mg", color: "#47A248" },
      { name: "Redis", icon: "Rd", color: "#DC382D" },
    ],
  },
];
