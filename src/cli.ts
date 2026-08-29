import { parseArgs, type ParseArgsOptionsConfig } from "node:util";
import { generateSessionId } from "./session.js";

export type CliAction = PromptAction | ErrorAction;
export type PromptAction = {
  action: "prompt";
  message: string;
  sessionId: string;
  model: string | undefined;
};
export type ErrorAction = { action: "error"; error: string };

const options = {
  new: {
    type: "boolean",
  },
  session: {
    type: "string",
    short: "s",
  },
  model: {
    type: "string",
    short: "m",
  },
} satisfies ParseArgsOptionsConfig;

export const getCliAction = (argv: string[]): CliAction => {
  const { positionals, values } = parseArgs({
    args: argv.slice(2),
    options,
    allowPositionals: true,
  });

  if (positionals.length > 1) {
    return {
      action: "error",
      error: "A maximum of 1 positional argument is accepted",
    };
  }

  if (positionals.length == 1 && positionals[0]) {
    const sessionId =
      values.new === true ? generateSessionId() : values.session;

    if (typeof sessionId === "undefined") {
      return {
        action: "error",
        error:
          "Please provide a session ID with either --new or --session <id>",
      };
    }

    return {
      action: "prompt",
      message: positionals[0],
      sessionId,
      model: values.model,
    };
  }

  return { action: "error", error: "Please provide a prompt" };
};
