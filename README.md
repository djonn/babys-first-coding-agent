# Babys first coding agent 🚼

Experimenting with building a super lightweight (dumb) llm coding agent.

The code and feature set should remain minimal as maybe I want to use it to tell people how simple a agent can be while still being useful (hopefully it will be).

## Goals

Here are some goals, maybe they will change

- [x] Call OpenAI-compatible API with no dependencies.
- [x] Invoke by inputting prompt in CLI.
- [x] Model selection in CLI.
- [x] Persist a session/context to allow conversations.
- [ ] System prompt read from AGENTS.md
- [x] Tool usage loop (dummy tool)
- [ ] Glob Files tool (return path + bytes, maybe line count)
- [ ] Read File tool (whole file)
- [ ] Read File tool (line range)
- [ ] Write File tool (whole file)
- [ ] Update File tool (line range)
- [ ] Continuous chat mode

## How to run

For development you can either use .env file or explicitly specify environment variables.

Run the agent with the dev script providing any necesary cli arguments.

```
npm run dev -- "What are some lesser known museums in Copenhagen? Keep the answer very short." --new
```

## References

OpenAI API Reference - https://developers.openai.com/api/reference/overview
OpenAI API Reference | Completions - https://developers.openai.com/api/reference/resources/chat/subresources/completions
JSON Schema Reference - https://json-schema.org/understanding-json-schema/reference
