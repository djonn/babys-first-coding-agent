import { getCliAction, type PromptAction } from "./cli.js";
import { addUserMessage, prompt } from "./provider.js";
import { readSession, writeSession } from "./session.js";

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
  const session = await readSession(action.sessionId);
  addUserMessage(action.message, session);

  console.log("> " + action.message);
  console.log();

  const response = await prompt(session, { model: action.model });
  console.log(response);
  console.log();
  console.log("Session: " + session.id);

  await writeSession(session);
};

main();
