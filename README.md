<p align="center">
  <img src="assets/banner.svg" alt="GODMODE — the open harness for agents that ship" width="100%" />
</p>

<p align="center">
  <strong>Council. Loop. Verify. Done.</strong><br/>
  Portable harness engineering for coding agents — across every major IDE and model.
</p>

<p align="center">
  <a href="#install"><img src="https://img.shields.io/badge/install-30%20seconds-c8ff00?style=for-the-badge&labelColor=0a0a0a" alt="install" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-f4f4f0?style=for-the-badge&labelColor=0a0a0a" alt="MIT" /></a>
  <a href="docs/resources.md"><img src="https://img.shields.io/badge/sources-2026%20canon-8cff66?style=for-the-badge&labelColor=0a0a0a" alt="sources" /></a>
  <a href="#works-everywhere"><img src="https://img.shields.io/badge/Cursor%20%7C%20Claude%20%7C%20Codex%20%7C%20Copilot%20%7C%20Windsurf-black?style=for-the-badge&labelColor=0a0a0a" alt="hosts" /></a>
  <a href="https://godmode-beta-three.vercel.app"><img src="https://img.shields.io/badge/site-live-c8ff00?style=for-the-badge&labelColor=0a0a0a" alt="site" /></a>
  <a href="https://github.com/edenbuilds/bloom/releases/tag/godmode-v0.1.0"><img src="https://img.shields.io/badge/release-v0.1.0-f4f4f0?style=for-the-badge&labelColor=0a0a0a" alt="release" /></a>
</p>

<p align="center">
  <img src="assets/loop.svg" alt="Perceive → Plan → Act → Verify loop" width="900" />
</p>

---

## Why GODMODE exists

Most “agent” demos die in the gap between a clever prompt and a system that ships.

**GODMODE** is the missing layer: an open, installable **harness kit** — doctrine, council, capped swarm, Plan-Execute-Verify loops, and external ship-gates — packaged as a real plugin for the tools people already use.

Built by [edenbuilds](https://github.com/edenbuilds) so teams can stop reinventing agent folklore, and so founders can hire people who already speak this language.

> The model is a component. **The harness is the product.**

---

## What you get

| Surface | What it is |
|---|---|
| **Doctrine** | Prompt → Context → Harness → Loop, compressed into laws that hold under pressure |
| **Warroom council** | Independent methodological lenses, then synthesis **with dissent preserved** |
| **Subagent swarm** | Parallel workers with spawn/depth caps, lineage, structured returns |
| **PEV + ship-gate** | Plan → Execute → **external** verify (tests/lint/types) until green |
| **Opus 5 patterns** | Narration diet, scope lock, no verify-theater, thinking-cost hygiene |
| **Adapters** | Cursor · Claude Code · Codex · Copilot · Windsurf · OpenAI Agents SDK |

<p align="center">
  <img src="assets/install-type.svg" alt="Install command animation" width="720" />
</p>

---

## Install

### 30-second path (any repo)

```bash
git clone https://github.com/edenbuilds/godmode.git
cd godmode
./scripts/install.sh /path/to/your/project
```

### Cursor
Add this repo as a local plugin (**Customize → Plugins**) — manifest at `.cursor-plugin/plugin.json`.

### Claude Code
```bash
claude --plugin-dir /path/to/godmode
```

### Codex / AGENTS.md hosts
Skills auto-load from `skills/*/SKILL.md`. Root `AGENTS.md` is the always-on surface.

Then in chat:

```text
/godmode     full harness mode
/warroom     council a consequential decision
/swarm       capped parallel workers
/pev         plan → execute → verify
/ship        run external ship-gate
```

---

## Architecture

```text
User
 └─ OVERMIND
      ├─ WARROOM   independent lenses → synthesis artifact
      ├─ PEV LOOP  plan.md → patches → verify command
      ├─ SWARM     workers[1..K]  K≤3  depth≤2   (defaults)
      └─ SHIP GATE tests · lint · types · diff budget
```

```mermaid
flowchart LR
  U[User goal] --> O[Overmind]
  O -->|consequential| W[Warroom council]
  O -->|feature work| P[PEV loop]
  O -->|wide parallel| S[Swarm captain]
  P --> G[Ship gate]
  S --> G
  W --> D[User decision]
  G -->|red| P
  G -->|green| Done[Outcome-first report]
```

Details: [`docs/doctrine.md`](docs/doctrine.md) · [`docs/architecture.md`](docs/architecture.md) · [`docs/council.md`](docs/council.md)

---

## Agents (lenses, not cosplay)

These are **methods**. They never impersonate celebrities and never claim endorsement.

| Agent | Job |
|---|---|
| `overmind` | Owns the loop, caps, and stop conditions |
| `first-principles` | Strip folklore · smallest true loop |
| `ship-density` | Max shipped surface area per unit risk |
| `scale-product` | Product clarity · compounding leverage |
| `verifier` | Adversarial external checks |
| `swarm-captain` | Spawn / steer / kill with lineage |
| `context-surgeon` | Compaction · handoffs · cache hygiene |
| `harness-smith` | Tools · permissions · hooks · budgets |

---

## Skills

`godmode-core` · `warroom-council` · `harness-design` · `agent-loop` · `subagent-swarm` · `pev-cycle` · `context-compact` · `opus-prompting` · `ship-gate` · `writer-verifier`

---

## Works everywhere

| Host | How |
|---|---|
| **Cursor** | `.cursor-plugin/` + rules/skills/agents/commands/hooks |
| **Claude Code** | `.claude-plugin/` + Agent Skills standard |
| **OpenAI Codex** | `.codex-plugin/` + `.agents/` + `agents/openai.yaml` sidecars |
| **Copilot / Windsurf** | `AGENTS.md` + copied skills — see `adapters/` |
| **OpenAI Agents SDK** | Map Overmind → manager, specialists → `as_tool()`, gates in code |

---

## The laws (read these)

1. **Code owns control flow.** The LLM reasons inside nodes; it does not invent the loop.
2. **Verify outside the model.** Done := tests/lint/types green — not “are you sure?”
3. **Delegate surgically.** Swarm only for independent, sizeable, parallel work.
4. **Council before consequential forks.** Independent analyses first; dissent preserved.
5. **Stop conditions beat vibes.** Max turns · no-progress · escalation · done-when-gates-pass.
6. **Finish the asked task.** Challenge in one sentence if needed — never silently widen.

Drop-in prompt snippets: [`references/prompt-snippets.md`](references/prompt-snippets.md)  
Curated 2026 sources (Opus 5, harness papers, orchestration guides): [`docs/resources.md`](docs/resources.md)

---

## Positioning

**For builders** — stop pasting vibes. Install a harness.

**For teams** — one shared doctrine across Cursor, Claude, Codex, and your SDK.

**For the ecosystem** — open MIT commons. Fork it. Improve the laws. File issues.

**For companies who want this installed** — [edenbuilds](https://github.com/edenbuilds) ships agent systems, eval harnesses, and productized AI workflows. GODMODE is the public spine.

---

## Validate

```bash
./scripts/validate.sh
```

---

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Small, sharp PRs > manifesto dumps.  
Issues that include a failing gate log get answered first.

---

## License

MIT © [edenbuilds](https://github.com/edenbuilds)

<p align="center">
  <img src="assets/icon.svg" width="64" alt="GODMODE icon" />
  <br/>
  <sub>Own the loop.</sub>
</p>
