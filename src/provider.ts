import type {
  ChatCompletionRequest,
  ChatCompletionResponse,
} from "./provider-types.js";
import type { Session } from "./session.js";

const API_KEY: string | undefined = process.env["OPENAI_API_KEY"];
const BASE_URL: string | undefined = process.env["OPENAI_API_BASE_URL"];
const MODEL = "gemma-4-26b";

type PromptOptions = {
  model: string | undefined;
};

/**
 * Returns the latest message and modifies the session conversation to include new messages.
 */
export const prompt = async (
  session: Session,
  options?: PromptOptions,
): Promise<string> => {
  const body: ChatCompletionRequest = {
    model: options?.model ?? MODEL,
    messages: session.conversation.map((x) => x.message),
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
  const lastMessage = data.choices.at(-1);

  if (data.choices.length > 1) console.warn("More than 1 choice in response");

  if (!lastMessage) throw new Error("No last message");
  if (lastMessage.finish_reason != "stop")
    throw new Error(
      `Finish reason should have been "stop", but was ${lastMessage.finish_reason}`,
    );

  session.conversation.push({
    persisted: false,
    message: {
      role: "assistant",
      content: lastMessage.message.content,
      reasoning_content: lastMessage.message.reasoning_content,
    },
  });

  return lastMessage.message.content;
};

export const addUserMessage = (message: string, session: Session): void => {
  session.conversation.push({
    persisted: false,
    message: { role: "user", content: message, reasoning_content: undefined },
  });
};
