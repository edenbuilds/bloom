# Harness capability matrix

GODMODE is a **doctrine kit** (skills / agents / rules / commands).  
It is not a runtime. It plugs into host harnesses.

| Capability | Cursor | Claude Code | Codex CLI | Copilot | OpenCode | Gemini CLI |
|---|---|---|---|---|---|---|
| `AGENTS.md` always-on | ✅ native | ✅ via `@AGENTS.md` | ✅ native | ✅ / `.github` | ✅ native | ✅ context file |
| Skills `SKILL.md` | ✅ | ✅ | ✅ (+8KB tip) | ✅ copy | ✅ | ✅ |
| Agents / subagents | ✅ `agents/` | ✅ | ✅ | ✅ profiles | ✅ | ✅ |
| Slash commands | ✅ | ✅ | → skills | ✅ | ✅ | ✅ TOML |
| Rules / hooks | ✅ `.mdc` + hooks | ✅ hooks | limited | limited | varies | varies |
| Plugin manifest | `.cursor-plugin/` | `.claude-plugin/` | `.codex-plugin/` | adapter docs | adapter docs | extension json |

## Install pointers

| Host | Doc |
|---|---|
| Cursor | [`adapters/cursor.md`](../adapters/cursor.md) |
| Claude Code | [`adapters/claude-code.md`](../adapters/claude-code.md) |
| Codex | [`adapters/openai-codex.md`](../adapters/openai-codex.md) |
| Copilot | [`adapters/copilot.md`](../adapters/copilot.md) |
| Windsurf | [`adapters/windsurf.md`](../adapters/windsurf.md) |
| OpenCode | [`adapters/opencode.md`](../adapters/opencode.md) |
| Gemini CLI | [`adapters/gemini.md`](../adapters/gemini.md) |
| Agents SDK | [`adapters/openai-agents-sdk.md`](../adapters/openai-agents-sdk.md) |

Inspired by the multi-harness matrix pattern popularized by [wshobson/agents](https://github.com/wshobson/agents) — GODMODE stays thin and opinionated instead of shipping a 200-agent marketplace.
