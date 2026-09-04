export type ChatCompletionMessage =
  | ChatCompletionUserMessage
  | ChatCompletionSystemMessage
  | ChatCompletionAssistantMessage
  | ChatCompletionToolMessage;

export type ChatCompletionUserMessage = {
  role: "user";
  content: string;
};

export type ChatCompletionSystemMessage = {
  role: "system";
  content: string;
};

export type ChatCompletionAssistantMessage = {
  role: "assistant";
  content: string;
  reasoning_content: string | undefined;
  tool_calls: ChatCompletionToolCall[] | undefined;
};

export type ChatCompletionToolMessage = {
  role: "tool";
  tool_call_id: string;
  content: string;
};

export type ChatCompletionToolCall = {
  id: string;
  type: "function";
  function: {
    name: string;
    arguments: string; // Should be json encoded, but the model migth make mistakes
  };
};

export type ChatCompletionRequest = {
  model: string;
  messages: ChatCompletionMessage[];
  tools: ChatCompletionTool[] | undefined;
};

export type ChatCompletionTool = {
  type: "function";
  function: {
    name: string;
    description?: string;
    parameters?: Record<string, unknown>; // JSON Schema
  };
};

export type ChatCompletionChoices = {
  finish_reason:
    | "stop"
    | "length"
    | "tool_calls"
    | "content_filter"
    | "function_call";
  message: ChatCompletionMessage;
};

export type ChatCompletionResponse = {
  choices: ChatCompletionChoices[];
};
