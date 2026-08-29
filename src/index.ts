import { prompt } from "./provider.js";

const PROMPT =
  "What are some lesser known museums in Copenhagen? Keep the answer very short.";

const main = async () => {
  console.log("> " + PROMPT);
  console.log();

  const response = await prompt(PROMPT);
  console.log(response);
};

main();
