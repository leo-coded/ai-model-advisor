"use client";

import type { ConversationTurn } from "@/lib/chat-types";
import { UserMessage } from "@/components/chat/user-message";
import { AgentMessage } from "@/components/chat/agent-message";
import { ScrollAnchor } from "@/components/chat/scroll-anchor";
import type { RefObject } from "react";

interface ChatThreadProps {
  turns: ConversationTurn[];
  containerRef: RefObject<HTMLDivElement | null>;
  isUserScrolledUp: boolean;
  scrollToBottom: () => void;
  onRetry: () => void;
  onEditPrompt: (content: string) => void;
  onReusePrompt: (content: string) => void;
}

export function ChatThread({
  turns,
  containerRef,
  isUserScrolledUp,
  scrollToBottom,
  onRetry,
  onEditPrompt,
  onReusePrompt,
}: ChatThreadProps) {
  return (
    <div className="relative flex-1 min-h-0">
      <div
        ref={containerRef}
        className="h-full overflow-y-auto scroll-smooth"
        role="log"
        aria-label="Conversation messages"
        aria-live="polite"
        aria-relevant="additions"
      >
        <div className="mx-auto max-w-3xl px-4 py-6 space-y-5">
          {turns.map((turn, index) => {
            if (turn.role === "user") {
              return (
                <UserMessage
                  key={turn.id}
                  content={turn.content}
                  onReuse={onReusePrompt}
                />
              );
            }

            const previousUserTurn = turns
              .slice(0, index)
              .reverse()
              .find((t) => t.role === "user");

            return (
              <AgentMessage
                key={turn.id}
                turn={turn}
                onRetry={onRetry}
                onEditPrompt={onEditPrompt}
                previousUserContent={previousUserTurn?.content}
              />
            );
          })}
        </div>
      </div>

      <ScrollAnchor visible={isUserScrolledUp} onClick={scrollToBottom} />
    </div>
  );
}
