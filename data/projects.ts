export type ProjectLink = Readonly<{ label: string; href: string }>;

export type Project = Readonly<{
  id: string;
  rank: "A" | "K" | "Q" | "J" | "10";
  title: string;
  hook: string;
  points: readonly string[];
  stack: readonly string[];
  when: string;
  links: readonly ProjectLink[];
  sketch: "eye" | "lantern" | "box" | "window" | "trophy";
}>;

export type SidePot = Readonly<{ id: string; title: string; line: string; stack: string; href?: string; status?: string }>;

/** The best five, dealt as a royal flush in clubs. */
export const royalFlush: readonly Project[] = [
  {
    id: "self-learning-agent",
    rank: "A",
    title: "Self-Learning Agent",
    hook: "Point your coding agent at a video. Get a note you'll keep, and a setup change you approved.",
    points: [
      "/learn-from <url> turns a talk into a vault note with validated proposals; nothing is applied without a yes.",
      "Triages a creator's latest uploads so you pick what's worth learning.",
      "On PyPI. 379 tests, 91% coverage, CI on Linux, macOS, and Windows.",
    ],
    stack: ["Python", "Claude Code", "PyPI"],
    when: "Sep 2026",
    links: [
      { label: "GitHub", href: "https://github.com/Soham-1827/Self-Learning-Agent-Claude" },
      { label: "PyPI", href: "https://pypi.org/project/self-learning-agent/" },
    ],
    sketch: "eye",
  },
  {
    id: "cold-start",
    rank: "K",
    title: "Cold Start",
    hook: "Reopening a dead project should take ninety seconds, not ninety minutes.",
    points: [
      "Reads git history and Claude Code session transcripts, then writes a briefing into an Obsidian vault.",
      "Every claim carries a citation you can check in two seconds.",
      "Built against a real corpus: 31 repositories, 30 of them dormant.",
    ],
    stack: ["Python", "Git", "Obsidian"],
    when: "Sep 2026",
    links: [{ label: "GitHub", href: "https://github.com/Soham-1827/Coldstart" }],
    sketch: "lantern",
  },
  {
    id: "exit-archive",
    rank: "Q",
    title: "Exit Archive",
    hook: "Token in, zip out. Leave Harvest with every record you ever made.",
    points: [
      "Exports every record, receipt, and invoice PDF into one zip with an offline viewer and a checksummed manifest.",
      "The API token is never stored or logged; download links expire after seven days.",
      "FastAPI and Stripe checkout, deployed on Render.",
    ],
    stack: ["Python", "FastAPI", "Stripe", "Render"],
    when: "Nov 2026",
    links: [
      { label: "Live", href: "https://exit-archive.onrender.com" },
      { label: "GitHub", href: "https://github.com/Soham-1827/exit_archive" },
    ],
    sketch: "box",
  },
  {
    id: "desktop-assistant",
    rank: "J",
    title: "Multi-Modal Desktop Assistant",
    hook: "Voice, text, and screen understanding in one desktop assistant.",
    points: [
      "Sub-200 ms responses across 100+ real-time interactions on an event-driven WebSocket and REST backend.",
      "95% intent and task-type accuracy across app control, screen analysis, and reminders.",
    ],
    stack: ["Electron", "Next.js", "React", "Express", "n8n"],
    when: "Aug 2025",
    links: [],
    sketch: "window",
  },
  {
    id: "codeflow",
    rank: "10",
    title: "CodeFlow Spark data pipeline",
    hook: "Won the CodeFlow Spark Challenge.",
    points: [
      "A TypeScript and React app that automates CSV cleaning, wellness analysis, and personalized recommendations with gAit LLM transformations.",
      "Serverless ingestion and analysis on AWS Lambda, Glue, S3, and RDS.",
    ],
    stack: ["TypeScript", "React", "Vite", "AWS"],
    when: "Nov 2024",
    links: [],
    sketch: "trophy",
  },
];

export const sidePots: readonly SidePot[] = [
  {
    id: "greeks",
    title: "Crypto Options Pricing & Greeks Explainer",
    line: "Heston-model Monte Carlo pricing with live spot prices, built to make Delta, Gamma, and Theta intuitive.",
    stack: "Python · Hugging Face Spaces",
    href: "https://huggingface.co/spaces/SRC-7777/Crypto-Options-Pricing-Greeks-Explainer",
  },
  {
    id: "mcp-postgres",
    title: "PostgreSQL MCP server",
    line: "A starter kit for research agents that query Postgres through the Model Context Protocol.",
    stack: "Python · PostgreSQL · AWS",
    href: "https://github.com/Soham-1827/mcp_postgres_aws",
  },
  {
    id: "crypto-sentiment",
    title: "Real-time crypto sentiment predictor",
    line: "Binance WebSocket prices joined with Reddit sentiment, predicted with LightGBM.",
    stack: "Python · LightGBM",
    href: "https://github.com/Soham-1827/Real-Time-Crypto-Sentiment-Price-Predictor",
  },
  {
    id: "jarvis",
    title: "Jarvis",
    line: "A personal agent on a home server that dispatches Claude Code workers and asks my phone before anything risky.",
    stack: "Python · Claude Code",
    href: "https://github.com/Soham-1827/Jarvis",
    status: "in progress",
  },
];
