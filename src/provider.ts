import type {
  ChatCompletionAssistantMessage,
  ChatCompletionChoices,
  ChatCompletionMessage,
  ChatCompletionRequest,
  ChatCompletionResponse,
  ChatCompletionTool,
  ChatCompletionToolMessage,
} from "./provider-types.js";
import type { Session } from "./session.js";

const API_KEY: string | undefined = process.env["OPENAI_API_KEY"];
const BASE_URL: string | undefined = process.env["OPENAI_API_BASE_URL"];
export const MODEL = "gemma-4-26b";

export type PromptOptions = {
  model: string;
  tools?: ChatCompletionTool[] | undefined;
};

/**
 * Returns the latest message and modifies the session conversation to include new messages.
 */
export const prompt = async (
  session: Session,
  options?: Partial<PromptOptions>,
): Promise<ChatCompletionChoices[]> => {
  const body: ChatCompletionRequest = {
    model: options?.model ?? MODEL,
    messages: session.conversation.map((x) => x.message),
    tools: options?.tools,
  };

  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify(body),
  });

  const data = (await response.json()) as ChatCompletionResponse;

  for (const message of data.choices
    .map((x) => x.message)
    .filter((x) => isAssistantMessage(x))) {
    addAssistantMessage(message, session);
  }

  return data.choices;
};

export const isAssistantMessage = (
  message: ChatCompletionMessage,
): message is ChatCompletionAssistantMessage => message.role === "assistant";

export const isToolMessage = (
  message: ChatCompletionMessage,
): message is ChatCompletionToolMessage => message.role === "tool";

const addAssistantMessage = (
  message: ChatCompletionAssistantMessage,
  session: Session,
) => {
  session.conversation.push({
    persisted: false,
    message: {
      role: "assistant",
      content: message.content,
      reasoning_content: message.reasoning_content,
      tool_calls: message.tool_calls,
    },
  });
};

export const addUserMessage = (message: string, session: Session): void => {
  session.conversation.push({
    persisted: false,
    message: { role: "user", content: message },
  });
};

export const addToolMessage = (
  toolCallId: string,
  content: string,
  session: Session,
) => {
  session.conversation.push({
    persisted: false,
    message: { role: "tool", tool_call_id: toolCallId, content: content },
  });
};
