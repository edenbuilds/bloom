# Gemini CLI adapter

1. Point Gemini context at root `AGENTS.md` via `.gemini/settings.json` or `gemini-extension.json` `contextFileName`.
2. Copy skills to `skills/<name>/SKILL.md`.
3. Copy agents to `agents/` per Gemini subagent spec.
4. Convert slash commands to Gemini command TOML if required by your CLI version.

```json
{
  "context": {
    "fileName": "AGENTS.md"
  }
}
```

Doctrine and ship-gates still apply — Gemini is another host, not a different religion.
