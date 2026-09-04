import type { ChatCompletionTool } from "./provider-types.js";

export type Tool = ChatCompletionTool & {
  apply: (args: Record<string, any>) => string;
};

export const helloWorldTool: Tool = {
  type: "function",
  function: {
    name: "HelloWorld",
    description: "Says hello to you.",
    parameters: {
      name: { type: "string" },
      required: ["name"],
    },
  },
  apply: ({ name }) => {
    if (typeof name !== "string") return `ERROR: "name" must be a string`;
    return `Hello ${name}!`;
  },
};
