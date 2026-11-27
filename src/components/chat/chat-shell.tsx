"use client";

import { useCallback, useState } from "react";
import { useChat } from "@/hooks/use-chat";
import { useAutoScroll } from "@/hooks/use-auto-scroll";
import { ChatHeader } from "@/components/chat/chat-header";
import { ChatThread } from "@/components/chat/chat-thread";
import { ChatWelcome } from "@/components/chat/chat-welcome";
import { ChatComposer } from "@/components/chat/chat-composer";

export function ChatShell() {
  const {
    turns,
    isActive,
    sendMessage,
    stopGeneration,
    retryLastMessage,
    resetConversation,
  } = useChat();

  const lastTurnContent = turns[turns.length - 1]?.content ?? "";
  const { containerRef, isUserScrolledUp, scrollToBottom } =
    useAutoScroll(lastTurnContent);

  const [composerInitialValue, setComposerInitialValue] = useState("");

  const handleSend = useCallback(
    (content: string) => {
      sendMessage(content);
      setComposerInitialValue("");
    },
    [sendMessage]
  );

  const handleSelectPrompt = useCallback(
    (prompt: string) => {
      sendMessage(prompt);
    },
    [sendMessage]
  );

  const handleEditPrompt = useCallback((content: string) => {
    setComposerInitialValue(content);
    setTimeout(() => {
      document.getElementById("chat-input")?.focus();
    }, 0);
  }, []);

  const handleReusePrompt = useCallback((content: string) => {
    setComposerInitialValue(content);
    setTimeout(() => {
      document.getElementById("chat-input")?.focus();
    }, 0);
  }, []);

  const handleNewChat = useCallback(() => {
    resetConversation();
    setComposerInitialValue("");
  }, [resetConversation]);

  const isEmpty = turns.length === 0;

  return (
    <div className="flex flex-col h-dvh bg-background">
      <ChatHeader
        onNewChat={handleNewChat}
        hasMessages={!isEmpty}
        isActive={isActive}
      />

      {isEmpty ? (
        <ChatWelcome onSelectPrompt={handleSelectPrompt} />
      ) : (
        <ChatThread
          turns={turns}
          containerRef={containerRef}
          isUserScrolledUp={isUserScrolledUp}
          scrollToBottom={scrollToBottom}
          onRetry={retryLastMessage}
          onEditPrompt={handleEditPrompt}
          onReusePrompt={handleReusePrompt}
        />
      )}

      <ChatComposer
        key={composerInitialValue}
        onSend={handleSend}
        onStop={stopGeneration}
        isActive={isActive}
        initialValue={composerInitialValue}
      />

      <div className="sr-only" aria-live="assertive" aria-atomic="true">
        {isActive ? "Agent is processing your request" : ""}
      </div>
    </div>
  );
}
