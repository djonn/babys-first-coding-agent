import type {
  ChatCompletionRequest,
  ChatCompletionResponse,
} from "./provider-types.js";

const API_KEY: string | undefined = process.env["OPENAI_API_KEY"];
const BASE_URL: string | undefined = process.env["OPENAI_API_BASE_URL"];
const MODEL = "gemma-4-26b";

type PromptOptions = {
  model: string | undefined;
};

export const prompt = async (
  message: string,
  options?: PromptOptions,
): Promise<string> => {
  const body: ChatCompletionRequest = {
    model: options?.model ?? MODEL,
    messages: [
      {
        role: "user",
        content: message,
      },
    ],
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

  if (!lastMessage) throw new Error("No last message");
  if (lastMessage.finish_reason != "stop")
    throw new Error(
      `Finish reason should have been "stop", but was ${lastMessage.finish_reason}`,
    );

  return lastMessage.message.content;
};
