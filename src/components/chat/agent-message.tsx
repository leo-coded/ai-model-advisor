"use client";

import { memo, useCallback, useState } from "react";
import { Copy, Check, RefreshCw, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarkdownRenderer } from "@/components/chat/markdown-renderer";
import type { ConversationTurn } from "@/lib/chat-types";

interface AgentMessageProps {
  turn: ConversationTurn;
  onRetry?: () => void;
  onEditPrompt?: (content: string) => void;
  previousUserContent?: string;
}

export const AgentMessage = memo(function AgentMessage({
  turn,
  onRetry,
  onEditPrompt,
  previousUserContent,
}: AgentMessageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(turn.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [turn.content]);

  const isError = turn.status === "error";
  const isCancelled = turn.status === "cancelled";
  const isStreaming = turn.status === "streaming";
  const hasContent = turn.content.length > 0;

  return (
    <div className="flex justify-start group">
      <div className="max-w-[95%] sm:max-w-[85%] min-w-0">
        {hasContent && (
          <div className="text-sm">
            <MarkdownRenderer content={turn.content} />
          </div>
        )}

        {isStreaming && !hasContent && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground py-2">
            <span className="flex gap-1" aria-hidden="true">
              <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:0ms] motion-reduce:animate-none" />
              <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:150ms] motion-reduce:animate-none" />
              <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:300ms] motion-reduce:animate-none" />
            </span>
            <span>Thinking...</span>
          </div>
        )}

        {isStreaming && hasContent && (
          <span
            className="inline-block size-2 rounded-full bg-primary animate-pulse ml-0.5 motion-reduce:animate-none"
            aria-hidden="true"
          />
        )}

        {isCancelled && (
          <p className="text-xs text-muted-foreground mt-2 italic">
            Generation stopped.
          </p>
        )}

        {isError && (
          <div
            className="mt-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2.5"
            role="alert"
          >
            <p className="text-sm text-destructive">
              {turn.error ?? "Something went wrong."}
            </p>
            <div className="flex gap-2 mt-2">
              {onRetry && (
                <Button
                  variant="outline"
                  size="xs"
                  onClick={onRetry}
                  className="gap-1"
                >
                  <RefreshCw className="size-3" />
                  Retry
                </Button>
              )}
              {onEditPrompt && previousUserContent && (
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => onEditPrompt(previousUserContent)}
                  className="gap-1"
                >
                  <Pencil className="size-3" />
                  Edit prompt
                </Button>
              )}
            </div>
          </div>
        )}

        {!isStreaming && !isError && hasContent && (
          <div className="flex gap-0.5 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={handleCopy}
              aria-label={copied ? "Copied" : "Copy response"}
            >
              {copied ? (
                <Check className="size-3 text-muted-foreground" />
              ) : (
                <Copy className="size-3 text-muted-foreground" />
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
});
