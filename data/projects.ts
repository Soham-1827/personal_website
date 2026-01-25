export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  category: "ai" | "web" | "data" | "other";
  github?: string;
  demo?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "ai-desktop-assistant",
    title: "Multi-Modal AI Desktop Assistant",
    description:
      "A powerful desktop assistant with voice, text, and vision capabilities achieving <200ms latency and 95% intent accuracy.",
    longDescription:
      "Built with Electron, Next.js, Express.js, and n8n for workflow automation. Features multi-modal input processing, real-time response generation, and seamless desktop integration.",
    image: "/images/projects/ai-assistant.png",
    tags: ["Electron", "Next.js", "Express.js", "n8n", "AI/ML"],
    category: "ai",
    github: "https://github.com/sohamchoulwar/ai-desktop-assistant",
    featured: true,
  },
  {
    id: "crypto-sentiment",
    title: "Real-time Crypto Sentiment Pipeline",
    description:
      "Live cryptocurrency sentiment analysis combining Binance WebSocket data with Reddit discussions using LightGBM.",
    longDescription:
      "A real-time data pipeline that ingests cryptocurrency price data via Binance WebSocket API and correlates it with Reddit sentiment analysis using LightGBM for predictive insights.",
    image: "/images/projects/crypto-sentiment.png",
    tags: ["Python", "WebSocket", "Reddit API", "LightGBM", "Data Pipeline"],
    category: "data",
    github: "https://github.com/sohamchoulwar/crypto-sentiment",
    featured: true,
  },
  {
    id: "mcp-server",
    title: "Enterprise MCP Server",
    description:
      "Secure MCP server providing access to 100+ data tables for 1,500+ employees at Bayer AG.",
    longDescription:
      "Built a production-grade MCP (Model Context Protocol) server in Python that enables secure, authenticated access to enterprise data tables, serving over 1,500 employees daily.",
    image: "/images/projects/mcp-server.png",
    tags: ["Python", "MCP", "Enterprise", "Data Security", "APIs"],
    category: "data",
    featured: true,
  },
  {
    id: "portfolio-chatbot",
    title: "AI Portfolio Chatbot",
    description:
      "The intelligent chatbot on this website! Ask me anything about Soham's background and projects.",
    image: "/images/projects/chatbot.png",
    tags: ["Next.js", "OpenAI", "Vercel AI SDK", "TypeScript"],
    category: "ai",
    github: "https://github.com/sohamchoulwar/portfolio",
    featured: false,
  },
];

export const projectCategories = [
  { id: "all", name: "All Projects" },
  { id: "ai", name: "AI/ML" },
  { id: "data", name: "Data Engineering" },
  { id: "web", name: "Web" },
];
