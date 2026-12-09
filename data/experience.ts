import type { Move } from "@/lib/chess";

export type Job = Readonly<{
  id: string;
  /** White's move in algebraic notation, one per job, in order. */
  notation: string;
  move: Move;
  /** Black's reply, played after this job (absent on the latest move). */
  reply?: Readonly<{ notation: string; move: Move }>;
  annotation?: "!" | "!!";
  role: string;
  org: string;
  place: string;
  dates: string;
  points: readonly string[];
}>;

// Jobs are listed newest first. The moves still play the Italian Game (Giuoco Piano) in order: 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.c3 Nf6 5.d4
export const jobs: readonly Job[] = [
  {
    id: "qualcomm",
    notation: "e4",
    move: { from: "e2", to: "e4" },
    reply: { notation: "e5", move: { from: "e7", to: "e5" } },
    annotation: "!",
    role: "AI Engineering Intern",
    org: "Qualcomm",
    place: "San Diego, CA",
    dates: "May – Aug 2026",
    points: [
      "Cut an internal analytics workflow from 30 minutes to under 60 seconds with coding-agent harnesses for natural-language data retrieval, filtering, and visualization, used by 200+ employees.",
      "Built four MCP servers connecting AI agents to modem-systems data and dashboard tools, from request to chart.",
      "Deployed on Kubernetes with per-user and backup Redis caches for fault-tolerant production use.",
    ],
  },
  {
    id: "walnutech",
    notation: "Nf3",
    move: { from: "g1", to: "f3" },
    reply: { notation: "Nc6", move: { from: "b8", to: "c6" } },
    role: "Software Engineering and Machine Learning Intern",
    org: "Walnutech PBC",
    place: "Phoenix, AZ",
    dates: "Sep – Nov 2025",
    points: [
      "Improved scholarship-match ranking 42% across 45,000+ scholarships with an agentic platform on MCP, FastAPI, LangGraph, MindsDB, and AWS ECS Fargate.",
      "Designed two-stage retrieval: MindsDB semantic search for recall, GPT-5 mini reranking for complex student profiles.",
      "Cut deployment lead time 55% and automated 90% of evaluation runs with Langfuse, LangGraph, and the Harbor evaluation framework.",
    ],
  },
  {
    id: "codelab",
    notation: "Bc4",
    move: { from: "f1", to: "c4" },
    reply: { notation: "Bc5", move: { from: "f8", to: "c5" } },
    role: "Researcher and Undergraduate Teaching Assistant",
    org: "ASU CodeLab",
    place: "Tempe, AZ",
    dates: "Aug 2025 – now",
    points: [
      "Raised simulated agent collaboration from 63% to 80% in a Stag Hunt simulation with GPT agents.",
      "Built the experiment framework and statistics pipeline behind 240+ multi-agent trials.",
    ],
  },
  {
    id: "bayer",
    notation: "c3",
    move: { from: "c2", to: "c3" },
    reply: { notation: "Nf6", move: { from: "g8", to: "f6" } },
    role: "AI/ML and Prompt Engineering Intern",
    org: "Bayer",
    place: "San Francisco, CA",
    dates: "Jun – Aug 2025",
    points: [
      "Improved data-retrieval efficiency 40% for 1,500+ employees with a Python MCP server spanning 100+ Databricks and PostgreSQL tables, AWS S3, and Terraform.",
      "Automated text-heavy workflows for 2,000 employees by deploying three AI assistants built with spaCy, NLTK, and Hugging Face Transformers.",
    ],
  },
  {
    id: "v2stech",
    notation: "d4",
    move: { from: "d2", to: "d4" },
    role: "Data Engineering Intern",
    org: "V2Stech Solutions",
    place: "Mumbai, India",
    dates: "May – Jul 2024",
    points: [
      "Cut P95 query latency 35% on a Python NLP recommender by profiling and tuning its txtai vector index, SVD pipeline, and cache layer.",
      "Reduced recommendation false positives 25% by fine-tuning Llama 2 with LoRA on domain data, served through FastAPI.",
    ],
  },
];

export const skills: readonly { group: string; items: readonly string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "Go", "C/C++", "SQL", "R", "GraphQL", "HTML/CSS"] },
  { group: "AI / ML", items: ["PyTorch", "TensorFlow", "Hugging Face", "scikit-learn", "LLMs", "RAG", "NLP", "Agentic AI", "MCP", "Inference systems"] },
  { group: "Agent systems", items: ["Coding-agent harnesses", "Agent evaluation (Harbor)", "Claude Code", "LangGraph", "Langfuse"] },
  { group: "Frameworks", items: ["React", "Next.js", "Node.js", "FastAPI", "Flask", "Django", "Material UI"] },
  { group: "Infrastructure", items: ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "Terraform", "Redis", "PostgreSQL", "MongoDB", "Databricks", "Git"] },
];
