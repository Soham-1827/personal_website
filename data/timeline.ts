export interface TimelineItem {
  id: string;
  title: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string | "Present";
  description: string;
  type: "education" | "work" | "achievement";
  highlights?: string[];
}

export const timelineItems: TimelineItem[] = [
  {
    id: "work-4",
    title: "Researcher and Undergraduate Teaching Assistant",
    organization: "Arizona State University, CodeLab",
    location: "Tempe, AZ",
    startDate: "Aug 2025",
    endDate: "Present",
    description:
      "Conducting research on multi-agent systems and assisting with undergraduate courses.",
    type: "work",
    highlights: [
      "Improved simulated agent collaboration success from 63% to 80% by building a Stag Hunt simulation using OpenAI GPT API",
      "Architected automated experimental framework with statistical analysis pipeline, orchestrating 240+ multi-agent trials",
    ],
  },
  {
    id: "work-3",
    title: "Software Engineering and Machine Learning Intern",
    organization: "Walnutech PBC",
    location: "Phoenix, AZ",
    startDate: "Sep 2025",
    endDate: "Nov 2025",
    description:
      "Built a generative AI scholarship matching platform improving match ranking by 42%.",
    type: "work",
    highlights: [
      "Built generative AI scholarship matching platform with MCP, FastAPI, LangGraph, MindsDB, and AWS ECS",
      "Designed two-stage retrieval pipeline using MindsDB semantic search and GPT-5 mini reranking",
      "Reduced deployment lead time by 55% by implementing end-to-end RAG workflow and CI/CD pipelines",
    ],
  },
  {
    id: "work-2",
    title: "AI/ML and Prompt Engineering Intern",
    organization: "Bayer AG",
    location: "San Francisco, CA",
    startDate: "Jun 2025",
    endDate: "Aug 2025",
    description:
      "Built an enterprise-grade MCP server and AI assistants for 1,500+ employees.",
    type: "work",
    highlights: [
      "Increased data retrieval efficiency by 40% by shipping a Python server implementing Model Context Protocol (MCP)",
      "Integrated Databricks, PostgreSQL, AWS S3, and Terraform to provide secure access to 100+ data tables",
      "Deployed three AI assistants using prompt engineering, spaCy, NLTK, and Hugging Face Transformers",
    ],
  },
  {
    id: "work-1",
    title: "Data Engineering Intern",
    organization: "V2Stech Solutions",
    location: "Mumbai, India",
    startDate: "May 2024",
    endDate: "Jul 2024",
    description:
      "Optimized NLP recommender engine and fine-tuned Llama 2 models.",
    type: "work",
    highlights: [
      "Cut P95 query latency by 35% in an NLP recommender engine built with Python, txtai, and SVD",
      "Reduced false positives in client recommendations by 25% by fine-tuning Llama 2 with LoRA",
    ],
  },
  {
    id: "edu-1",
    title: "B.S. Computer Science, Minor in Data Science",
    organization: "Arizona State University",
    location: "Tempe, AZ",
    startDate: "Aug 2022",
    endDate: "May 2027",
    description:
      "Pursuing Computer Science with a focus on AI/ML and Data Science. Maintaining a 3.95 GPA.",
    type: "education",
    highlights: [
      "GPA: 3.95",
      "Dean's List, CodeFlow Spark Challenge Winner",
      "Coursework: Distributed Systems, Deep Learning, Machine Learning, System Design",
    ],
  },
];
