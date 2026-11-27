"use client";

import { useCallback, useState } from "react";
import { SendHorizonal, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAutoResize } from "@/hooks/use-auto-resize";
import { MAX_MESSAGE_LENGTH } from "@/lib/constants";

interface ChatComposerProps {
  onSend: (content: string) => void;
  onStop: () => void;
  isActive: boolean;
  initialValue?: string;
}

export function ChatComposer({
  onSend,
  onStop,
  isActive,
  initialValue = "",
}: ChatComposerProps) {
  const [value, setValue] = useState(initialValue);
  const { textareaRef, adjustHeight, resetHeight } = useAutoResize();
  const [validationError, setValidationError] = useState<string | null>(null);

  const trimmed = value.trim();
  const canSend = trimmed.length > 0 && !isActive;
  const isOverLimit = trimmed.length > MAX_MESSAGE_LENGTH;

  const handleSend = useCallback(() => {
    if (!canSend) return;
    if (isOverLimit) {
      setValidationError(
        `Message is too long (${trimmed.length}/${MAX_MESSAGE_LENGTH} characters).`
      );
      return;
    }
    setValidationError(null);
    onSend(trimmed);
    setValue("");
    resetHeight();
  }, [canSend, isOverLimit, trimmed, onSend, resetHeight]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
      if (e.key === "Escape" && isActive) {
        e.preventDefault();
        onStop();
      }
    },
    [handleSend, isActive, onStop]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setValue(e.target.value);
      setValidationError(null);
      adjustHeight();
    },
    [adjustHeight]
  );

  return (
    <div className="border-t border-border bg-background px-3 py-3 sm:px-4">
      <div className="mx-auto max-w-3xl">
        {validationError && (
          <p className="text-xs text-destructive mb-1.5 px-1" role="alert">
            {validationError}
          </p>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-end gap-2 rounded-2xl border border-border bg-card px-3 py-2 focus-within:border-ring/50 focus-within:ring-2 focus-within:ring-ring/20 transition-shadow"
        >
          <label htmlFor="chat-input" className="sr-only">
            Describe your AI use case
          </label>
          <textarea
            ref={textareaRef}
            id="chat-input"
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Describe your AI use case..."
            rows={1}
            disabled={isActive}
            className="flex-1 resize-none bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none disabled:opacity-50 leading-6 py-0.5 overflow-y-hidden"
            aria-invalid={!!validationError}
            aria-describedby={validationError ? "composer-error" : undefined}
          />
          {isActive ? (
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              onClick={onStop}
              aria-label="Stop generation"
              className="shrink-0"
            >
              <Square className="size-3.5" />
            </Button>
          ) : (
            <Button
              type="submit"
              variant="default"
              size="icon-sm"
              disabled={!canSend}
              aria-label="Send message"
              className="shrink-0"
            >
              <SendHorizonal className="size-3.5" />
            </Button>
          )}
        </form>
        <p className="text-[10px] text-muted-foreground/60 text-center mt-1.5">
          Press Enter to send, Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
