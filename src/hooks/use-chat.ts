"use client";

import { useCallback, useRef, useState } from "react";
import { ConversationStatus } from "@/lib/constants";
import type { ConversationTurn } from "@/lib/chat-types";
import type { ChatMessage } from "@/lib/types";
import { sendChatStream } from "@/lib/api-client";

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useChat() {
  const [turns, setTurns] = useState<ConversationTurn[]>([]);
  const [status, setStatus] = useState<ConversationStatus>(
    ConversationStatus.Idle
  );
  const abortRef = useRef<AbortController | null>(null);
  const assistantIdRef = useRef<string>("");

  const isActive =
    status === ConversationStatus.Sending ||
    status === ConversationStatus.Streaming;

  const sendMessage = useCallback(
    (content: string) => {
      if (isActive) return;

      const userTurn: ConversationTurn = {
        id: generateId(),
        role: "user",
        content,
        status: "complete",
      };

      const assistantId = generateId();
      assistantIdRef.current = assistantId;

      const assistantTurn: ConversationTurn = {
        id: assistantId,
        role: "assistant",
        content: "",
        status: "streaming",
      };

      setTurns((prev) => [...prev, userTurn, assistantTurn]);
      setStatus(ConversationStatus.Sending);

      const history: ChatMessage[] = [
        ...turns
          .filter((t) => t.status === "complete")
          .map((t) => ({ role: t.role, content: t.content })),
        { role: "user" as const, content },
      ];

      const controller = new AbortController();
      abortRef.current = controller;

      sendChatStream(
        history,
        {
          onText: (text) => {
            setStatus(ConversationStatus.Streaming);
            setTurns((prev) =>
              prev.map((t) =>
                t.id === assistantIdRef.current
                  ? { ...t, content: t.content + text }
                  : t
              )
            );
          },
          onDone: () => {
            setTurns((prev) =>
              prev.map((t) =>
                t.id === assistantIdRef.current
                  ? { ...t, status: "complete" }
                  : t
              )
            );
            setStatus(ConversationStatus.Idle);
            abortRef.current = null;
          },
          onError: (error) => {
            setTurns((prev) =>
              prev.map((t) =>
                t.id === assistantIdRef.current
                  ? { ...t, status: "error", error }
                  : t
              )
            );
            setStatus(ConversationStatus.Error);
            abortRef.current = null;
          },
        },
        controller.signal
      );
    },
    [isActive, turns]
  );

  const stopGeneration = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setTurns((prev) =>
      prev.map((t) =>
        t.id === assistantIdRef.current && t.status === "streaming"
          ? { ...t, status: "cancelled" }
          : t
      )
    );
    setStatus(ConversationStatus.Idle);
  }, []);

  const retryLastMessage = useCallback(() => {
    const lastUserTurn = [...turns].reverse().find((t) => t.role === "user");
    if (!lastUserTurn) return;

    setTurns((prev) => {
      const lastUserIndex = prev.findLastIndex((t) => t.role === "user");
      if (lastUserIndex === -1) return prev;
      return prev.slice(0, lastUserIndex);
    });

    setTimeout(() => {
      sendMessage(lastUserTurn.content);
    }, 0);
  }, [turns, sendMessage]);

  const resetConversation = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setTurns([]);
    setStatus(ConversationStatus.Idle);
  }, []);

  return {
    turns,
    status,
    isActive,
    sendMessage,
    stopGeneration,
    retryLastMessage,
    resetConversation,
  };
}
