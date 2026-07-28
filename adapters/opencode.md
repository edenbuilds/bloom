# OpenCode adapter

1. Copy skills into `.opencode/skills/` (hyphenated names OK).
2. Copy agents into `.opencode/agents/` with `mode: subagent` where applicable.
3. Copy commands into `.opencode/commands/`.
4. Keep root `AGENTS.md` — OpenCode reads it natively.

```bash
./scripts/install.sh .
mkdir -p .opencode/skills .opencode/agents .opencode/commands
cp -R .cursor/skills/* .opencode/skills/ 2>/dev/null || cp -R skills/* .opencode/skills/
cp agents/*.md .opencode/agents/
cp commands/*.md .opencode/commands/
```

Use `/godmode` workflows as chat macros if slash routing differs.
