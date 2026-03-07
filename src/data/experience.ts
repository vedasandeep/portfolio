export interface ExperienceItem {
  year: string;
  title: string;
  organization?: string;
  description: string;
  type: "work" | "education" | "achievement" | "project";
}

export const experience: ExperienceItem[] = [
  {
  year: "2025",
  title: "Deep Learning Intern",
  organization: "Central Institute of Tool Design",
  description:
    "Designed and implemented neural network models for image recognition using TensorFlow and Keras. Built data preprocessing and augmentation pipelines and improved model accuracy through hyperparameter tuning.",
  type: "work",
},
{
  year: "2024",
  title: "AI Creators Intern",
  organization: "Swecha Learning",
  description:
    "Contributed to an initiative focused on using AI to preserve regional languages. Built responsive web interfaces using React and Node.js and experimented with generative AI tools.",
  type: "work",
},
{
  year: "2023–Present",
  title: "Independent Software Development",
  description:
    "Building full-stack and AI-driven projects while exploring system design and cloud architectures. Developed applications including AI traffic surveillance systems, backend platforms, and developer productivity tools.",
  type: "project",
},
];
