import { openai } from "@ai-sdk/openai";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { chatbotSystemPrompt } from "@/data/chatbot-context";

export const runtime = "edge";

const MAX_MESSAGES = 16;
const MAX_CHARS = 2000;

function textOf(message: UIMessage): string {
  return message.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
}

function isValid(body: unknown): body is { messages: UIMessage[] } {
  if (typeof body !== "object" || body === null) return false;
  const messages = (body as { messages?: unknown }).messages;
  return (
    Array.isArray(messages) &&
    messages.length > 0 &&
    messages.every(
      (m) =>
        typeof m === "object" && m !== null &&
        ((m as UIMessage).role === "user" || (m as UIMessage).role === "assistant") &&
        Array.isArray((m as UIMessage).parts),
    )
  );
}

export async function POST(req: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return Response.json({ success: false, error: "Chat is not configured." }, { status: 503 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ success: false, error: "Invalid JSON." }, { status: 400 });
  }
  if (!isValid(body)) {
    return Response.json({ success: false, error: "Invalid messages." }, { status: 400 });
  }

  // Keep only recent text, capped, so one visitor can't run up the bill.
  const messages = body.messages.slice(-MAX_MESSAGES).map((m) => ({
    ...m,
    parts: [{ type: "text" as const, text: textOf(m).slice(0, MAX_CHARS) }],
  }));

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system: chatbotSystemPrompt,
    messages: await convertToModelMessages(messages),
    maxOutputTokens: 400,
  });
  return result.toUIMessageStreamResponse();
}
