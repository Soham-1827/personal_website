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
      { name: "Java", level: "intermediate" },
      { name: "SQL", level: "advanced" },
    ],
  },
  {
    name: "AI/ML",
    icon: "brain",
    skills: [
      { name: "PyTorch", level: "advanced" },
      { name: "TensorFlow", level: "advanced" },
      { name: "scikit-learn", level: "expert" },
      { name: "LangChain", level: "advanced" },
      { name: "OpenAI API", level: "advanced" },
      { name: "LightGBM", level: "intermediate" },
    ],
  },
  {
    name: "Web Development",
    icon: "globe",
    skills: [
      { name: "React", level: "expert" },
      { name: "Next.js", level: "advanced" },
      { name: "Django", level: "intermediate" },
      { name: "FastAPI", level: "advanced" },
      { name: "Tailwind CSS", level: "expert" },
      { name: "Node.js", level: "intermediate" },
    ],
  },
  {
    name: "Data & Tools",
    icon: "database",
    skills: [
      { name: "PostgreSQL", level: "advanced" },
      { name: "MongoDB", level: "intermediate" },
      { name: "Pandas", level: "expert" },
      { name: "Git", level: "expert" },
      { name: "Docker", level: "intermediate" },
      { name: "Linux", level: "advanced" },
    ],
  },
];
