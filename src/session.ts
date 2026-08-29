import { type ChatCompletionMessage } from "./provider-types.js";
import { homedir } from "node:os";
import path from "node:path";
import { access, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { randomBytes } from "node:crypto";
import type { PathLike } from "node:fs";

export type Session = {
  id: string;
  conversation: SessionLine[];
};

type SessionLine = {
  message: ChatCompletionMessage;
  persisted: boolean;
};

const sessionFolder = path.join(
  homedir(),
  ".babys-first-coding-agent",
  "sessions",
);

const getSessionFilePath = (sessionId: string) =>
  path.join(sessionFolder, sessionId + ".jsonl");

const ensureSessionFolder = async () => {
  await mkdir(sessionFolder, { recursive: true });
};

const fileExists = (path: PathLike) =>
  access(path)
    .then(() => true)
    .catch(() => false);

export const generateSessionId = () => randomBytes(16).toString("hex");

export const writeSession = async (session: Session) => {
  await ensureSessionFolder();
  const sessionFilePath = getSessionFilePath(session.id);
  const notPersisted = session.conversation.filter((sl) => !sl.persisted);

  for (const line of notPersisted) {
    await writeFile(sessionFilePath, JSON.stringify(line.message) + "\n", {
      flag: "a",
      encoding: "utf8",
    });

    line.persisted = true;
  }
};

export const readSession = async (sessionId: string): Promise<Session> => {
  const sessionFilePath = getSessionFilePath(sessionId);
  const sessionFileExists = await fileExists(sessionFilePath);

  if (!sessionFileExists) {
    return { id: sessionId, conversation: [] };
  }

  const content = await readFile(sessionFilePath, { encoding: "utf8" });
  const lines = content.split("\n");

  const conversation = lines
    .filter((l) => l.trim() !== "")
    .map((l) => ({
      message: JSON.parse(l),
      persisted: true,
    }));

  return { id: sessionId, conversation };
};
