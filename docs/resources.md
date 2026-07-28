# Trending resources (curated for GODMODE)

Living bibliography behind the plugin. Bias: agent harnesses, loops, multi-agent orchestration, and production prompting — not toy chatbot demos.

## Prompting & model behavior

- [Prompting Claude Opus 5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5) — verbosity, narration, scope, subagent spawn, self-correction, thinking-disabled artifacts
- [Claude prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) — cross-model Claude techniques
- [Effort parameter](https://platform.claude.com/docs/en/build-with-claude/effort) — cost/quality control without disabling thinking

## Harness & loop engineering

- [Designing Your Own AI Harness](https://dev.to/alexmercedcoder/designing-your-own-ai-harness-a-deep-dive-into-the-architecture-of-agent-loops-tools-context-2knl) — loops, compaction, subagent isolation, unattended safety
- [How to Build a Coding Agent Harness: 6 Core Layers](https://futureagi.com/blog/how-to-build-a-coding-agent-harness/) — provider, loop, tools, context, sandbox, permissions
- [Prompt, Harness, and Loop Engineering](https://ernie55ernie.github.io/ai/2026/07/04/prompt-harness-and-loop-engineering.html) — simple composable patterns; think/act/observe/verify
- [Harness Engineering for AI Coding Agents](https://www.augmentcode.com/guides/harness-engineering-ai-coding-agents) — constraint harnesses, feedback loops, PEV, quality gates
- [From Prompts to Harnesses](https://bits-bytes-nn.github.io/insights/agentic-ai/2026/04/05/evolution-of-ai-agentic-patterns-en.html) — Prompt → Context → Harness shift; Fowler cybernetic governor framing
- [Code as Agent Harness (guide)](https://cc.bruniaux.com/guide/agent-harness/) — arXiv 2605.18747 synthesis; perceive/plan/act; hooks
- [LLM-as-Code / Agentic Programming](https://arxiv.org/pdf/2606.15874) — code-driven workflows; LLM as adaptive node, not orchestrator of everything
- [Every Agent Has a Harness (deepset)](https://www.deepset.ai/blog/haystack-3-sovereign-agents) — harness sovereignty, hooks, budgets, model independence
- [Swarm management in agent harnesses (Arize)](https://arize.com/blog/swarm-management-of-agent-harnesses/) — lineage, steer/kill, depth caps, cleanup

## Multi-agent orchestration

- [OpenAI: Orchestration and handoffs](https://developers.openai.com/api/docs/guides/agents/orchestration) — handoffs vs agents-as-tools
- [OpenAI Agents SDK: multi-agent](https://openai.github.io/openai-agents-python/multi_agent/) — manager patterns, code-orchestrated parallelism
- Anthropic writer-verifier patterns (see Opus 5 multi-agent coordination notes)

## Portable skills & repo standards

- [AGENTS.md](https://agents.md/) — cross-tool repo instructions (30+ agents)
- [Agent Skills (Anthropic)](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) — SKILL.md progressive disclosure; open standard
- [Cursor plugins reference](https://cursor.com/docs/reference/plugins) — rules, skills, agents, commands, hooks
- [Claude Code plugins](https://code.claude.com/docs/en/plugins) — `.claude-plugin/plugin.json` layout

## Trending GitHub repos (benchmark set)

| Repo | Why it matters |
|---|---|
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | Mega harness OS — gravity we don’t chase head-on |
| [wshobson/agents](https://github.com/wshobson/agents) | Multi-harness marketplace pattern + adapter matrix |
| [shareAI-lab/learn-claude-code](https://github.com/shareAI-lab/learn-claude-code) | Education / nano-harness narrative |
| [code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent) | Power-user coding runtime |
| [langchain-ai/deepagents](https://github.com/langchain-ai/deepagents) | Batteries-included SDK harness |
| [hoangnb24/repository-harness](https://github.com/hoangnb24/repository-harness) | Repo-as-system-of-record cousin |
| [agentsmd/agents.md](https://github.com/agentsmd/agents.md) | AGENTS.md standard |
| [ai-boost/awesome-harness-engineering](https://github.com/ai-boost/awesome-harness-engineering) | Map we must be listed on |

Full analysis: [`LANDSCAPE.md`](LANDSCAPE.md) · [`COMPARISON.md`](COMPARISON.md) · [`SCOPE.md`](SCOPE.md)

## How GODMODE maps them

| Resource idea | GODMODE surface |
|---|---|
| Opus 5 spawn/verbosity/scope | `skills/opus-prompting`, `rules/delegation-law.mdc` |
| Six-layer harness | `skills/harness-design`, `agents/harness-smith.md` |
| PEV / external verify | `skills/pev-cycle`, `skills/ship-gate`, `agents/verifier.md` |
| Swarm lineage + caps | `skills/subagent-swarm`, `agents/swarm-captain.md` |
| Council / independent lenses | `skills/warroom-council`, `/warroom` |
| Handoffs vs tools | `docs/architecture.md`, `adapters/openai-agents-sdk.md` |
| AGENTS.md + SKILL.md | root `AGENTS.md`, `skills/*/SKILL.md` |
| Multi-harness matrix | `docs/harnesses.md`, `adapters/*` |
