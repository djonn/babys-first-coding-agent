import { parseArgs, type ParseArgsOptionsConfig } from "node:util";

export type CliAction = PromptAction | ErrorAction;
export type PromptAction = {
  action: "prompt";
  message: string;
  model: string | undefined;
};
export type ErrorAction = { action: "error"; error: string };

const options = {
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
    return { action: "prompt", message: positionals[0], model: values.model };
  }

  return { action: "error", error: "Please provide a prompt" };
};
