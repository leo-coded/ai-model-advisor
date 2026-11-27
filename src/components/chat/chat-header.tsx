"use client";

import { SquarePen } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatHeaderProps {
  onNewChat: () => void;
  hasMessages: boolean;
  isActive: boolean;
}

export function ChatHeader({
  onNewChat,
  hasMessages,
  isActive,
}: ChatHeaderProps) {
  const handleNewChat = () => {
    if (isActive) {
      const confirmed = window.confirm(
        "A response is still being generated. Start a new chat anyway?"
      );
      if (!confirmed) return;
    }
    onNewChat();
  };

  return (
    <header className="flex items-center justify-between border-b border-border bg-background/80 backdrop-blur-sm px-4 py-2.5 sticky top-0 z-20">
      <div className="flex items-center gap-2">
        <h1 className="text-sm font-semibold text-foreground">
          AI Model Advisor
        </h1>
      </div>
      {hasMessages && (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleNewChat}
          className="gap-1.5 text-muted-foreground hover:text-foreground"
          aria-label="Start new chat"
        >
          <SquarePen className="size-4" />
          <span className="hidden sm:inline text-xs">New chat</span>
        </Button>
      )}
    </header>
  );
}
