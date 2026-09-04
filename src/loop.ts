import type { ChatCompletionMessage } from "./provider-types.js";
import {
  addToolMessage,
  isAssistantMessage,
  MODEL,
  prompt,
  type PromptOptions,
} from "./provider.js";
import type { Session } from "./session.js";
import { helloWorldTool, type Tool } from "./tools.js";

type LoopOptions = PromptOptions & {
  printFn: (message: string) => void | Promise<void>;
};

const defaultOptions = {
  printFn: console.log,
  model: MODEL,
} satisfies LoopOptions;

const AVAILABLE_TOOLS: Tool[] = [helloWorldTool];

export const loop = async (
  session: Session,
  options?: Partial<LoopOptions>,
): Promise<void> => {
  const printFn = options?.printFn ?? defaultOptions.printFn;

  let hasStopped = false;

  while (!hasStopped) {
    const choices = await prompt(session, { tools: AVAILABLE_TOOLS });

    const lastMessage = choices.at(-1);
    if (!!lastMessage?.message.content) {
      printFn(lastMessage?.message.content);
    }

    for (const choice of choices) {
      switch (choice.finish_reason) {
        case "stop":
        case "length":
          hasStopped = true;
          break;
        case "tool_calls":
          handleToolCalls(choice.message, session, printFn);
          break;
        default:
          printFn("Something unexpected occurred");
      }
    }
  }
};

const handleToolCalls = (
  message: ChatCompletionMessage,
  session: Session,
  printFn: (message: string) => void,
) => {
  if (!isAssistantMessage(message)) return;
  if (!message.tool_calls) return;

  for (const toolCall of message.tool_calls) {
    printFn(`[Tool Call (${toolCall.id})] ${toolCall.function.name}`);

    const tool = AVAILABLE_TOOLS.find(
      (tool) => tool.function.name === toolCall.function.name,
    );

    if (!tool) {
      printFn("Could not find tool");
      continue;
    }

    const toolArgs = JSON.parse(toolCall.function.arguments);
    const toolRestult = tool.apply(toolArgs);

    addToolMessage(toolCall.id, toolRestult, session);
  }
};
