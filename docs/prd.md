# PRD: agentloop

| | |
|---|---|
| **Status** | Draft v0.1 |
| **Owner** | edenbuilds |
| **Repo** | [edenbuilds/agentloop](https://github.com/edenbuilds/agentloop) |
| **Type** | Portable agent plugin (skills / commands / agents / rules) |
| **License** | MIT (+ vendored Finding-Unknowns, MIT) |

---

## 1. Summary

**agentloop** is a harness-first plugin for coding agents. It makes autonomy reliable by owning control flow (discover → council → plan/execute/verify → craft → ship), verifying outside the model, and preferring one strong composed pass over a noisy swarm.

One-liner: *Define the mission once. Clarify unknowns. Loop until the gate is green. Ship without AI slop.*

---

## 2. Problem

Strong models are bottlenecked by:

1. **Unknown unknowns** — prompts that skip the territory (codebase, taste, constraints).
2. **Model-owned control flow** — agents invent loops, pad narration, and declare “done” on vibes.
3. **Noisy parallelism** — five shallow workers instead of one excellent pass.
4. **Craft failure** — generic AI copy/UI, weak audits, no merge comprehension.

Existing “agent packs” are often persona cosplay. Teams need a **portable harness + craft gates**, not a chatbot costume.

---

## 3. Goals

| ID | Goal | Measure |
|---|---|---|
| G1 | Agents finish asked scope with external verification | Ship-gate commands run; failures block “done” |
| G2 | Discovery happens before expensive builds | `/unknowns` (or equivalent) used when map is fuzzy |
| G3 | Quality over swarm by default | Craft/discovery stay single-threaded unless work is large + independent |
| G4 | Portable across major coding agents | Installable in Cursor, Claude Code, Codex (+ documented others) |
| G5 | Public surface doesn’t look like AI slop | Landing + docs pass `no-ai-slop` / `humanise` / contrast checks |
| G6 | Clear attribution & honesty | Third-party notices; no fake celebrity lenses; no invented CI green |

### Non-goals

- Not a hosted agent cloud / new runtime.
- Not a celebrity persona pack.
- Not an IDE replacement.
- Not auto-merging without human review (quiz/ship-gate aid review; they don’t skip it).
- Not fine-tuning or model hosting.

---

## 4. Users & jobs

| Persona | Job to be done |
|---|---|
| **Solo builder** | Ship features/fixes with an agent that doesn’t thrash or hallucinate done |
| **Tech lead** | Standardize how agents plan, verify, and hand off PRs across the team |
| **Designer / PM adjacent** | Polish landing/UI/copy with audits instead of generic AI mush |
| **Plugin author** | Bundle doctrine + skills that work in multiple agent hosts |

Primary job: *“Turn a fuzzy mission into a verified shippable outcome with minimal babysitting.”*

---

## 5. Product surface

### 5.1 Runtime shape

```
OVERMIND
  ├─ Discovery   (/unknowns — Finding-Unknowns pack)
  ├─ Warroom     (/warroom — independent lenses → synthesis)
  ├─ Swarm       (/swarm — capped, independent tracks only)
  ├─ PEV loop    (/pev — plan → execute → verify)
  ├─ Craft       (/polish /humanise /audit)
  └─ Ship gate   (/ship + optional /quiz)
```

State for multi-step work: `.agentloop/` (goal, plan, notes, verify log).

### 5.2 Command map

| Command | Job |
|---|---|
| `/agentloop` | Full harness mode |
| `/unknowns` | Blindspot / interview / references / plan before build |
| `/warroom` | Council for consequential decisions |
| `/swarm` | Capped parallel workers |
| `/pev` | Plan → Execute → Verify |
| `/polish` | No-slop → humanise → contrast → SEO → UX |
| `/humanise` | Slop kill + human voice (ponytail optional) |
| `/audit` | UI/UX + deployment + SEO launch audit |
| `/ship` | External ship gate |
| `/quiz` | Comprehension quiz before merge |

### 5.3 Skill packs

| Pack | Skills (representative) |
|---|---|
| **Harness** | `agentloop-core`, `agent-loop`, `pev-cycle`, `harness-design`, `subagent-swarm`, `ship-gate`, `writer-verifier`, `context-compact`, `warroom-council`, `opus-prompting` |
| **Craft** | `no-ai-slop`, `humanise`, `optional-ponytail`, `ui-ux-audit`, `deployment-audit`, `seo-copywriting`, `contrasting`, `quality-compose` |
| **Discovery** *(vendored)* | `blindspot-pass`, `brainstorm-prototypes`, `interview-me`, `reference-hunt`, `implementation-plan`, `implementation-notes`, `pitch-packager`, `change-quiz`, `context-audit`, `agent-interface-design`, `progressive-disclosure` |

### 5.4 Marketing / install site

Static `site/` — dark SaaS / terminal layout, amber/orange accent, dark/light, mobile. Documents install paths and craft/discovery value props. OSS — no billing surface.

---

## 6. Requirements

### Functional

| ID | Requirement | Priority |
|---|---|---|
| F1 | Install as local plugin / skills dir on Cursor & Claude Code | P0 |
| F2 | Skills use agentskills `SKILL.md` frontmatter (`name` matches folder) | P0 |
| F3 | Slash commands for harness, discovery, craft, ship | P0 |
| F4 | Doctrine rules always-on: harness owns loop; external verify; no celebrity cosplay | P0 |
| F5 | `quality-compose` prefers single-threaded craft/discovery | P0 |
| F6 | Swarm has hard spawn/depth caps; no self-verify spawns | P0 |
| F7 | Ship gate detects project scripts; refuses false “done” | P0 |
| F8 | Finding-Unknowns skills vendored with MIT notice + attribution | P0 |
| F9 | `optional-ponytail` off unless user enables | P1 |
| F10 | Landing page dark/light + responsive | P1 |
| F11 | `scripts/validate.sh` gates plugin structure | P0 |
| F12 | Codex / Copilot / Windsurf adapters documented | P1 |

### Non-functional

| ID | Requirement |
|---|---|
| N1 | No network required for core plugin operation (host agent may still need net) |
| N2 | Skill text dense; no filler sections |
| N3 | Validate in &lt;2s on a laptop |
| N4 | Portable: no host-specific binary runtime |
| N5 | Honest about third-party provenance |

### Explicit out of scope (v0)

- Hosted dashboard, telemetry product, paid tiers
- Auto-approve / auto-merge bots
- Fine-tuned weights
- Guaranteeing zero regressions across all repos

---

## 7. User flows

### Flow A — Fuzzy feature

1. User: “Add billing portal like Stripe’s.”
2. `/unknowns` → `reference-hunt` / `interview-me` / `implementation-plan`.
3. `/agentloop` or `/pev` with verify command from repo scripts.
4. `implementation-notes` for deviations.
5. `/ship` → optional `/quiz` → human merge.

### Flow B — Launch polish

1. User: “Make the landing not look AI.”
2. `/polish` → `no-ai-slop` → `humanise` → `contrasting` → `seo-copywriting` → `ui-ux-audit`.
3. `/audit` if deploy readiness matters.
4. Outcome-first summary.

### Flow C — Consequential architecture

1. `/warroom` + `contrasting` (steelman).
2. Synthesis with dissent preserved.
3. Reversible next move → PEV.

---

## 8. Success metrics

**Leading (v0 qualitative / manual)**

- Plugin validates clean (`validate.sh`).
- Install → `/agentloop` visible in at least Cursor + Claude Code.
- One end-to-end demo: unknowns → pev → ship on a sample repo.
- Landing hero + craft section reviewed under dark + light + mobile.

**Later (if usage is observable)**

- % of sessions that run an external gate before “done”
- % of fuzzy tasks that invoke discovery before first code write
- Swarm spawn rate vs. single-pass craft rate
- Stars / clones / marketplace installs (vanity; secondary)

---

## 9. Risks & mitigations

| Risk | Mitigation |
|---|---|
| Skill bloat / conflicting instructions | `context-audit`; progressive disclosure; validate skill names |
| Agents ignore doctrine | Always-on rules + short AGENTS.md; ship-gate as hard stop |
| Swarm abuse | Caps + quality-compose default; delegation law |
| Upstream Finding-Unknowns drift | Pin vendored copy; THIRD_PARTY + NOTICE; periodic sync |
| Host differences (Cursor vs Codex flags) | Document; don’t rely on `disable-model-invocation` alone |
| “Done” theater | External gates only; change-quiz for large diffs |

---

## 10. Milestones

| Milestone | Deliverable |
|---|---|
| M1 | Harness pack + doctrine + validate script |
| M2 | Craft pack + `/polish` `/humanise` `/audit` |
| M3 | Discovery pack (Finding-Unknowns) + `/unknowns` `/quiz` |
| M4 | Public landing (`site/`) dark/light + mobile |
| M5 | Published GitHub repo with install docs |
| M6 | Host smoke receipts (Cursor + Claude Code) |
| M7 | Marketplace / skills.sh discoverability |
| M8 | Upstream sync policy for Finding-Unknowns |

---

## 11. Open questions

1. Should discovery auto-trigger inside `/agentloop` when confidence is low, or stay user-invoked (`/unknowns`) only?
2. Publish as Claude/Cursor marketplace plugin, skills.sh entry, or both?
3. Keep landing as static `site/` only, or also deploy a live URL?
4. Ponytail: keep the playful name or rename for enterprise adopters?

---

## 12. References

- Doctrine: [`docs/doctrine.md`](./doctrine.md)
- Architecture: [`docs/architecture.md`](./architecture.md)
- Council: [`docs/council.md`](./council.md)
- Third-party: [`../THIRD_PARTY.md`](../THIRD_PARTY.md)
- Upstream discovery pack: https://github.com/Neeeophytee/finding-unknowns-skills
