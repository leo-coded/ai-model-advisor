export const API_ENDPOINT = "/api/chat" as const;

export const MAX_MESSAGE_LENGTH = 4000;
export const MIN_MESSAGE_LENGTH = 1;
export const REQUEST_TIMEOUT_MS = 120_000;

export const COMPOSER_MAX_ROWS = 8;
export const COMPOSER_MIN_ROWS = 1;

export const CHAT_COLUMN_MAX_WIDTH = "48rem";

export const STARTER_PROMPTS = [
  {
    label: "Code assistant",
    prompt:
      "I need an AI model for a coding assistant that helps developers write, debug, and review code. It should handle multiple programming languages, understand large codebases via long context windows, and run on a managed API. Budget: up to $15/1M output tokens.",
  },
  {
    label: "Document analysis",
    prompt:
      "I want to build a document analysis pipeline that processes scanned invoices and contracts (PDF + images). The model needs strong OCR/vision capabilities, structured JSON output, and low latency. Budget: under $10/1M input tokens.",
  },
  {
    label: "Customer support chatbot",
    prompt:
      "I'm building a customer support chatbot for an e-commerce platform. It needs to be conversational, handle multi-turn dialogue, support English and Spanish, and be cost-effective at high volume (~50M tokens/day). Budget: under $3/1M output tokens.",
  },
  {
    label: "Data extraction pipeline",
    prompt:
      "I need a model for a high-throughput batch data extraction pipeline. It will process thousands of unstructured text documents per hour, extract entities into structured JSON, and must run on-premise for data privacy. Budget: open to self-hosting costs.",
  },
] as const;

export enum ConversationStatus {
  Idle = "idle",
  Sending = "sending",
  Streaming = "streaming",
  Error = "error",
  Cancelled = "cancelled",
}
