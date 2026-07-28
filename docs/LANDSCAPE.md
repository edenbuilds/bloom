# Status & competitive landscape

**Last updated:** 2026-07-28

## Status (brutal honesty)

| Question | Answer |
|---|---|
| Is GODMODE its own GitHub repo? | **No.** `edenbuilds/godmode` does not exist yet. |
| Where does it live? | Orphan branch on bloom: [`cursor/godmode-repo-a5cc`](https://github.com/edenbuilds/bloom/tree/cursor/godmode-repo-a5cc) |
| Release zip? | Yes — [`godmode-v0.1.0`](https://github.com/edenbuilds/bloom/releases/tag/godmode-v0.1.0) |
| Marketing site? | Yes — https://godmode-beta-three.vercel.app |
| Blocker for own repo? | Cloud agent GitHub App is scoped to **bloom only** — cannot `createRepository`. Fix: run `./scripts/publish.sh` as edenbuilds. |

Until the cut happens, GODMODE is a **product trapped inside another product’s git history**. That is the #1 launch blocker.

---

## Who’s winning the category right now

| Repo | Stars (approx) | What they are | Threat to GODMODE |
|---|---:|---|---|
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | 235k | “Harness performance OS” — skills, instincts, memory, security | Mega-brand gravity; we don’t out-scale them |
| [shareAI-lab/learn-claude-code](https://github.com/shareAI-lab/learn-claude-code) | 72k | Teach-a-harness from zero (nano Claude Code) | Owns **education** narrative |
| [code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent) | 67k | Heavy coding harness for complex codebases | Owns **power-user runtime** |
| [zhayujie/CowAgent](https://github.com/zhayujie/CowAgent) | 46k | Multi-channel assistant harness | Different surface (chat/channels) |
| [wshobson/agents](https://github.com/wshobson/agents) | 38k | Multi-harness **plugin marketplace** (200+ agents, 175 skills) | Owns **catalog + adapters** |
| [langchain-ai/deepagents](https://github.com/langchain-ai/deepagents) | 27k | Batteries-included framework harness | Owns **SDK builders** |
| [agentsmd/agents.md](https://github.com/agentsmd/agents.md) | 23k | The AGENTS.md format itself | Owns **standard** |
| [xai-org/grok-build](https://github.com/xai-org/grok-build) | 23k | xAI coding harness + TUI | Corporate distribution |
| [HKUDS/OpenHarness](https://github.com/HKUDS/OpenHarness) | 15k | Open harness + personal agent | General harness brand |
| [walkinglabs/learn-harness-engineering](https://github.com/walkinglabs/learn-harness-engineering) | 11k | Beginner harness curriculum | Education lane |
| [aden-hive/hive](https://github.com/aden-hive/hive) | 11k | Multi-agent production harness | Swarm/runtime |
| [hoangnb24/repository-harness](https://github.com/hoangnb24/repository-harness) | 1.1k | Repo-as-system-of-record for agents | Closest **philosophy cousin** |
| [ai-boost/awesome-harness-engineering](https://github.com/ai-boost/awesome-harness-engineering) | 3.3k | Awesome list / map of the field | Distribution channel we must enter |

### Patterns the winners share
1. **Own repo + memorable name** on day one  
2. **One killer sentence** in the README hero  
3. **Multi-harness matrix** (not Cursor-only)  
4. Either a **huge catalog** (wshobson) or a **tiny teachable core** (learn-claude-code) — middle mush dies  
5. **Proof** — demos, evals, or “from 0 to 1” lessons  
6. Listed on **awesome-harness** maps within a week of launch  

---

## Where GODMODE can be #1 (the wedge)

We will **not** beat ECC on stars or wshobson on agent count in month one.

We **can** own this sentence:

> **GODMODE is the opinionated verification-first doctrine kit** — council without cosplay, surgical swarm, PEV + ship-gates — portable across every major coding harness.

| Lane | Winner today | GODMODE move |
|---|---|---|
| Marketplace / catalog | wshobson/agents | Don’t compete on volume — stay thin + sharp |
| Teach harness internals | learn-claude-code | Link out; offer doctrine course later |
| Runtime / TUI | oh-my-openagent, grok-build | Stay plugin-layer, not another runtime |
| Repo-as-record | repository-harness | Align; interop via `.godmode/` artifacts |
| **Doctrine + ship-gates + anti-cosplay council** | *vacant* | **This is us** |

---

## Gap analysis → make GODMODE the best

| Gap | Severity | Action |
|---|---|---|
| Not an individual repo | **P0** | `./scripts/publish.sh` as edenbuilds |
| Missing OpenCode / Gemini / Copilot-native adapters | P0 | Ship `docs/harnesses.md` + adapter stubs |
| Fat AGENTS.md vs OpenAI “~150 line TOC” practice | P1 | Slim to TOC; detail in docs |
| No eval fixtures proving laws | P1 | `evals/` with council / swarm / ship-gate cases |
| Not on awesome lists | P1 | PR into ai-boost + walkinglabs lists after repo cut |
| No demo GIF / asciinema | P1 | Record `/pev` red→green |
| No `npx` / GH Action install | P2 | After repo cut |
| Collaborators not invited | P2 | Needs user OAuth (App token blocked) |

See [`SCOPE.md`](SCOPE.md) for the execution board.
