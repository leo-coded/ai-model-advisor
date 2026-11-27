"use client";

import { ConversationStatus } from "@/lib/constants";

interface ThinkingIndicatorProps {
  status: ConversationStatus;
}

export function ThinkingIndicator({ status }: ThinkingIndicatorProps) {
  if (
    status !== ConversationStatus.Sending &&
    status !== ConversationStatus.Streaming
  ) {
    return null;
  }

  const label =
    status === ConversationStatus.Sending
      ? "Connecting to agent..."
      : "Evaluating models for your scenario...";

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground py-1">
      <span className="flex gap-1" aria-hidden="true">
        <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:0ms] motion-reduce:animate-none" />
        <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:150ms] motion-reduce:animate-none" />
        <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:300ms] motion-reduce:animate-none" />
      </span>
      <span aria-live="polite">{label}</span>
    </div>
  );
}
