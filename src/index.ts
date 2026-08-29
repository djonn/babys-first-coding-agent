import { parseArgs, type PromptAction } from "./cli.js";
import { prompt } from "./provider.js";

const main = async () => {
  const cliAction = parseArgs(process.argv);

  switch (cliAction.action) {
    case "prompt":
      handlePrompt(cliAction);
      break;
    case "error":
      console.error(cliAction.error);
      process.exit(1);
  }
};

const handlePrompt = async (action: PromptAction): Promise<void> => {
  console.log("> " + action.message);
  console.log();

  const response = await prompt(action.message);
  console.log(response);
};

main();
