export type ChatCompletionMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export type ChatCompletionRequest = {
  model: string;
  messages: ChatCompletionMessage[];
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
