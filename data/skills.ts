export interface Skill {
  name: string;
  level: "beginner" | "intermediate" | "advanced" | "expert";
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    icon: "code",
    skills: [
      { name: "Python", level: "expert" },
      { name: "TypeScript", level: "advanced" },
      { name: "JavaScript", level: "advanced" },
      { name: "C++", level: "advanced" },
      { name: "Go", level: "intermediate" },
      { name: "SQL", level: "advanced" },
    ],
  },
  {
    name: "AI/ML & Data",
    icon: "brain",
    skills: [
      { name: "PyTorch", level: "advanced" },
      { name: "TensorFlow", level: "advanced" },
      { name: "LangChain", level: "expert" },
      { name: "LangGraph", level: "advanced" },
      { name: "MindsDB", level: "advanced" },
      { name: "scikit-learn", level: "expert" },
    ],
  },
  {
    name: "Web & Backend",
    icon: "globe",
    skills: [
      { name: "React", level: "expert" },
      { name: "Next.js", level: "expert" },
      { name: "FastAPI", level: "advanced" },
      { name: "Django", level: "intermediate" },
      { name: "Node.js", level: "advanced" },
      { name: "GraphQL", level: "intermediate" },
    ],
  },
  {
    name: "Cloud & DevOps",
    icon: "database",
    skills: [
      { name: "AWS", level: "advanced" },
      { name: "Docker", level: "advanced" },
      { name: "Terraform", level: "intermediate" },
      { name: "PostgreSQL", level: "advanced" },
      { name: "Git", level: "expert" },
      { name: "Linux", level: "advanced" },
    ],
  },
];
