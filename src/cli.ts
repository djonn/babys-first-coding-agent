export type CliAction = PromptAction | ErrorAction;
export type PromptAction = { action: "prompt"; message: string };
export type ErrorAction = { action: "error"; error: string };

export const parseArgs = (argv: string[]): CliAction => {
  const args = argv.slice(2);
  if (args.length == 1 && !args[0]?.startsWith("-")) {
    return { action: "prompt", message: args[0]! };
  }

  return { action: "error", error: "Error" };
};
