<p align="center">
  <img src="assets/banner.svg" alt="GODMODE — the open harness for agents that ship" width="100%" />
</p>

<p align="center">
  <strong>The open harness for agents that ship.</strong><br/>
  <em>Council. Loop. Verify. Done.</em>
</p>

<p align="center">
  <a href="#install"><img src="https://img.shields.io/badge/install-one%20curl-c8ff00?style=for-the-badge&labelColor=0a0a0a" alt="install" /></a>
  <a href="MANIFESTO.md"><img src="https://img.shields.io/badge/manifesto-10%20laws-f4f4f0?style=for-the-badge&labelColor=0a0a0a" alt="manifesto" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-8cff66?style=for-the-badge&labelColor=0a0a0a" alt="MIT" /></a>
  <a href="https://godmode-beta-three.vercel.app"><img src="https://img.shields.io/badge/site-live-c8ff00?style=for-the-badge&labelColor=0a0a0a" alt="site" /></a>
</p>

<p align="center">
  <a href="#why-teams-star-this">Why star</a> ·
  <a href="#install">Install</a> ·
  <a href="MANIFESTO.md">Manifesto</a> ·
  <a href="examples/">Examples</a> ·
  <a href="docs/LANDSCAPE.md">Landscape</a> ·
  <a href="docs/COMPARISON.md">Compare</a> ·
  <a href="docs/SCOPE.md">Scope</a> ·
  <a href="ROADMAP.md">Roadmap</a>
</p>

> **Status:** product-complete on branch — **not yet an individual GitHub repo.**  
> Cut it with `./scripts/publish.sh` (see [`docs/LANDSCAPE.md`](docs/LANDSCAPE.md)).

---

### 3-second pitch

> Your coding agent doesn’t need a better pep talk.  
> It needs a **harness**: stop conditions, ship-gates, capped swarm, and a council that doesn’t cosplay.

<p align="center">
  <img src="assets/compare.svg" alt="Without a harness vs with GODMODE" width="100%" />
</p>

<p align="center">
  <img src="assets/loop.svg" alt="Perceive → Plan → Act → Verify" width="900" />
</p>

---

## Why teams star this

| If you… | GODMODE gives you… |
|---|---|
| Paste the same “be careful” prompt into 4 IDEs | **One kit** → Cursor, Claude, Codex, Copilot, Windsurf, Agents SDK |
| Watch agents claim “done” while CI is red | **Ship-gate** — external verify is the definition of done |
| Spawn 12 subagents that thrash | **Swarm law** — caps, lineage, structured returns |
| Run celebrity-impersonation “councils” | **Warroom** — method lenses, dissent preserved, you decide |
| Reinvent harness folklore every sprint | **Doctrine + skills** the industry can share |

Built by [edenbuilds](https://github.com/edenbuilds) — open commons for builders, signal for teams hiring people who already speak harness.

> **The model is a component. The harness is the product.**  
> — [MANIFESTO.md](MANIFESTO.md)

---

## Install

### One curl (any project)

```bash
curl -fsSL https://raw.githubusercontent.com/edenbuilds/bloom/cursor/godmode-repo-a5cc/scripts/curl-install.sh | bash -s -- .
```

### From clone

```bash
git clone --branch cursor/godmode-repo-a5cc --depth 1 https://github.com/edenbuilds/bloom.git godmode
cd godmode && ./scripts/install.sh /path/to/your/project
```

### Host plugins

| Host | Path |
|---|---|
| **Cursor** | Customize → Plugins → this directory (`.cursor-plugin/`) |
| **Claude Code** | `claude --plugin-dir /path/to/godmode` |
| **Codex** | skills via `.agents/` + `AGENTS.md` |

Then:

```text
/godmode     enter harness mode
/warroom     council a consequential call
/swarm       capped parallel workers
/pev         plan → execute → verify
/ship        run the external gate
```

<p align="center">
  <img src="assets/install-type.svg" alt="Install animation" width="720" />
</p>

---

## Proof, not vibes

Real shapes of work (copy into your team playbook):

- [`examples/warroom-decision.md`](examples/warroom-decision.md) — independent lenses → synthesis
- [`examples/pev-run.md`](examples/pev-run.md) — red→green via ship-gate
- [`examples/swarm-returns.yaml`](examples/swarm-returns.yaml) — structured worker merges

```text
User goal
  └─ OVERMIND
       ├─ WARROOM   lenses → dissent preserved
       ├─ PEV       plan → patch → verify command
       ├─ SWARM     K≤3, depth≤2 (defaults)
       └─ SHIP GATE tests · lint · types
```

---

## The 10 laws (compressed)

1. Model ≠ product  
2. English ≠ control plane  
3. Done = external predicate  
4. Swarm is a scalpel  
5. Council without cosplay  
6. Portability = sovereignty  
7. Delete folklore  
8. Make failure cheap  
9. Teach the vocabulary  
10. **Own the loop**

Full text: [`MANIFESTO.md`](MANIFESTO.md) · Deep doctrine: [`docs/doctrine.md`](docs/doctrine.md) · 2026 sources: [`docs/resources.md`](docs/resources.md)

---

## What’s inside

**8 agents** — `overmind` · `first-principles` · `ship-density` · `scale-product` · `verifier` · `swarm-captain` · `context-surgeon` · `harness-smith`  

**10 skills** — `godmode-core` · `warroom-council` · `harness-design` · `agent-loop` · `subagent-swarm` · `pev-cycle` · `context-compact` · `opus-prompting` · `ship-gate` · `writer-verifier`

**Rules / commands / hooks / adapters** — Cursor · Claude · Codex · Copilot · Windsurf · OpenCode · Gemini · Agents SDK.

```bash
./scripts/validate.sh
./evals/run.sh
```

**Wedge vs the field:** we don’t try to out-catalog [wshobson/agents](https://github.com/wshobson/agents) or out-star [ECC](https://github.com/affaan-m/ECC). We own **verification-first doctrine** — see [`docs/COMPARISON.md`](docs/COMPARISON.md) + [`docs/LANDSCAPE.md`](docs/LANDSCAPE.md).

---

## Star this if

- You’re tired of agent demos that can’t survive CI  
- You want one vocabulary across your company’s IDEs  
- You believe harness engineering is the real 2026 skill  

Fork it. File a [failure-mode issue](.github/ISSUE_TEMPLATE/failure-mode.yml). Improve a law.  

Need this installed as a production system? → [edenbuilds](https://github.com/edenbuilds)

---

## License

MIT © [edenbuilds](https://github.com/edenbuilds)

<p align="center">
  <img src="assets/icon.svg" width="72" alt="GODMODE" />
  <br/>
  <sub><strong>Own the loop.</strong></sub>
</p>
