import { getCliAction, type PromptAction } from "./cli.js";
import { prompt } from "./provider.js";

const main = async () => {
  const cliAction = getCliAction(process.argv);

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

  const response = await prompt(action.message, { model: action.model });
  console.log(response);
};

main();
