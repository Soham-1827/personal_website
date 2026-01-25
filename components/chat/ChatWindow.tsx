"use client";

import { useEffect, useRef } from "react";
import { X, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  onSend: (message: string) => void;
  onClose: () => void;
}

const suggestedQuestions = [
  "What projects has Soham worked on?",
  "Tell me about his experience at Bayer",
  "What are his technical skills?",
];

export function ChatWindow({ messages, isLoading, onSend, onClose }: ChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex h-[500px] w-[360px] flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/95 shadow-2xl shadow-purple-500/10 backdrop-blur-xl sm:w-[400px]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-800 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-indigo-600">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="font-semibold text-white">Soham&apos;s AI Assistant</p>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-xs text-gray-400">Online</span>
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
          aria-label="Close chat"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col h-full">
            <div className="text-center mb-6">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20">
                <Sparkles className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                Hi there!
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                I&apos;m Soham&apos;s AI assistant. Ask me anything about his background, skills, or projects!
              </p>
            </div>
            <div className="space-y-2 mt-auto">
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-3">
                Suggested questions
              </p>
              {suggestedQuestions.map((question) => (
                <button
                  key={question}
                  onClick={() => onSend(question)}
                  className="w-full rounded-xl border border-gray-700 bg-gray-800/50 px-4 py-3 text-left text-sm text-gray-300 transition-all duration-300 hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-white"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                content={message.content}
              />
            ))}
            {isLoading && (
              <ChatMessage role="assistant" content="" isLoading />
            )}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-800 p-4 bg-gray-900/50">
        <ChatInput onSend={onSend} disabled={isLoading} />
      </div>
    </div>
  );
}
