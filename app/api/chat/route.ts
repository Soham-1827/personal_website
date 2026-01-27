import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";
import { chatbotSystemPrompt } from "@/data/chatbot-context";

export const runtime = "edge";

export async function POST(req: Request) {
  const { messages } = await req.json();

  console.log("Processing chat request...");
  
  // Sanitize messages to ensure they match CoreMessage format
  const coreMessages = messages.map((m: any) => {
    let content = m.content;
    if (m.parts && Array.isArray(m.parts)) {
      content = m.parts
        .filter((p: any) => p.type === 'text')
        .map((p: any) => p.text)
        .join('');
    }
    return { role: m.role, content };
  });

  const result = await streamText({
    model: openai("gpt-4o-mini"),
    system: chatbotSystemPrompt,
    messages: coreMessages,
  });

  // @ts-ignore
  return result.toUIMessageStreamResponse();
}
