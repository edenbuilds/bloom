# Claude Code adapter

1. `claude --plugin-dir /path/to/agentloop`
2. Manifest: `.claude-plugin/plugin.json`
3. Skills: `skills/*/SKILL.md` (Agent Skills open standard)
4. Agents: `agents/*.md`
5. Point `CLAUDE.md` at shared instructions with `@AGENTS.md` (already shipped).

Opus 5 tuning lives in `skills/opus-prompting`.
