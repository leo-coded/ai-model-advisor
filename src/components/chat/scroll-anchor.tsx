"use client";

import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ScrollAnchorProps {
  visible: boolean;
  onClick: () => void;
}

export function ScrollAnchor({ visible, onClick }: ScrollAnchorProps) {
  if (!visible) return null;

  return (
    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10">
      <Button
        variant="outline"
        size="sm"
        onClick={onClick}
        className="shadow-md rounded-full gap-1"
        aria-label="Scroll to latest message"
      >
        <ArrowDown className="size-3.5" />
        <span className="text-xs">New messages</span>
      </Button>
    </div>
  );
}
