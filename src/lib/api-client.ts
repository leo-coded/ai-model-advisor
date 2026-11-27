import { API_ENDPOINT, REQUEST_TIMEOUT_MS } from "@/lib/constants";
import type { ChatMessage, SSEEvent } from "@/lib/types";

export interface StreamCallbacks {
  onText: (text: string) => void;
  onDone: () => void;
  onError: (error: string) => void;
}

export function sendChatStream(
  messages: ChatMessage[],
  callbacks: StreamCallbacks,
  signal?: AbortSignal
): void {
  const timeout = setTimeout(() => {
    callbacks.onError("Request timed out. Please try again.");
  }, REQUEST_TIMEOUT_MS);

  fetch(API_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
    signal,
  })
    .then(async (response) => {
      clearTimeout(timeout);

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        const message =
          (body as { error?: string } | null)?.error ??
          mapHttpStatusToMessage(response.status);
        callbacks.onError(message);
        return;
      }

      const reader = response.body?.getReader();
      if (!reader) {
        callbacks.onError("Failed to read response stream.");
        return;
      }

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data: ")) continue;

          const json = trimmed.slice(6);
          try {
            const event: SSEEvent = JSON.parse(json);

            if ("text" in event) {
              callbacks.onText(event.text);
            } else if ("done" in event) {
              callbacks.onDone();
            } else if ("error" in event) {
              callbacks.onError(event.error);
            }
          } catch {
            callbacks.onError("Failed to parse server response.");
          }
        }
      }
    })
    .catch((err: unknown) => {
      clearTimeout(timeout);
      if (err instanceof DOMException && err.name === "AbortError") return;
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred.";
      callbacks.onError(message);
    });
}

function mapHttpStatusToMessage(status: number): string {
  switch (status) {
    case 400:
      return "Invalid request. Please check your message and try again.";
    case 429:
      return "Too many requests. Please wait a moment before trying again.";
    case 500:
    case 502:
    case 503:
      return "The server encountered an error. Please try again shortly.";
    default:
      return `Request failed (status ${status}). Please try again.`;
  }
}
