"use client";

import { memo, useCallback, useState } from "react";
import { Copy, Check, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UserMessageProps {
  content: string;
  onReuse?: (content: string) => void;
}

export const UserMessage = memo(function UserMessage({
  content,
  onReuse,
}: UserMessageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [content]);

  return (
    <div className="flex justify-end group">
      <div className="max-w-[85%] sm:max-w-[75%]">
        <div className="rounded-2xl rounded-br-sm bg-primary text-primary-foreground px-4 py-2.5">
          <p className="whitespace-pre-wrap wrap-break-word text-sm leading-relaxed">
            {content}
          </p>
        </div>
        <div className="flex justify-end gap-0.5 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={handleCopy}
            aria-label={copied ? "Copied" : "Copy message"}
          >
            {copied ? (
              <Check className="size-3 text-muted-foreground" />
            ) : (
              <Copy className="size-3 text-muted-foreground" />
            )}
          </Button>
          {onReuse && (
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => onReuse(content)}
              aria-label="Reuse this prompt"
            >
              <RotateCcw className="size-3 text-muted-foreground" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
});
