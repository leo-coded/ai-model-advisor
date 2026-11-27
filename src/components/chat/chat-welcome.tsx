"use client";

import { Sparkles } from "lucide-react";
import { STARTER_PROMPTS } from "@/lib/constants";

interface ChatWelcomeProps {
  onSelectPrompt: (prompt: string) => void;
}

export function ChatWelcome({ onSelectPrompt }: ChatWelcomeProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-12">
      <div className="flex flex-col items-center gap-4 max-w-md text-center">
        <div className="flex items-center justify-center size-12 rounded-2xl bg-primary/10">
          <Sparkles className="size-6 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-semibold text-foreground">
            AI Model Advisor
          </h1>
          <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
            Describe your use case and I&apos;ll research and rank the best AI
            models for your scenario with real-time data.
          </p>
        </div>
      </div>

      <div className="mt-8 w-full max-w-lg">
        <p className="text-xs font-medium text-muted-foreground mb-3 text-center">
          Try a scenario
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {STARTER_PROMPTS.map((starter) => (
            <button
              key={starter.label}
              onClick={() => onSelectPrompt(starter.prompt)}
              className="cursor-pointer group text-left rounded-xl border border-border bg-card px-3.5 py-3 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="text-sm font-medium text-foreground">
                {starter.label}
              </span>
              <span className="block text-xs text-muted-foreground mt-0.5 line-clamp-2 leading-relaxed">
                {starter.prompt.slice(0, 90)}...
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
