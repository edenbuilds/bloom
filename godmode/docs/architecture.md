# Architecture

## Dual orchestration modes

GODMODE supports both patterns from modern SDKs:

| Mode | When | Ownership |
|---|---|---|
| **Agents-as-tools (manager)** | Overmind keeps the user reply; specialists return bounded results | Default for coding swarms |
| **Handoffs** | A specialist should own the next conversational branch | Routing / policy boundaries |

Prefer **manager + tools** for shipping code. Prefer **handoffs** when the conversation itself must change owner (e.g., security policy lane).

## Runtime topology

```text
User
  └─ Overmind
       ├─ Warroom (optional): N independent lenses → synthesis artifact
       ├─ PEV loop: plan.json → patches → verify.sh
       ├─ Swarm captain: workers[1..K], K≤cap, depth≤D
       └─ Ship gate: external commands → pass/fail structured errors
```

## Artifacts (file-backed memory)

Prefer durable files over chat-only state:

| Artifact | Purpose |
|---|---|
| `.godmode/goal.md` | Goal, constraints, done-definition |
| `.godmode/plan.md` | Current PEV plan |
| `.godmode/council/` | Immutable first-round lens analyses |
| `.godmode/synthesis.md` | Agreements, dissent, decision |
| `.godmode/swarm/` | Worker briefs + structured returns |
| `.godmode/verify.log` | Latest external gate output |

## Stop condition schema

```yaml
success: "npm test && npm run lint"
max_turns: 40
no_progress:
  window: 5
  signal: "same failing test hash OR empty diff"
escalate_to_human:
  - "destructive prod action"
  - "ambiguous product ownership"
  - "security-sensitive secret handling"
```

## Permission tiers

1. **Read** — search, open, list
2. **Write** — edit project files
3. **Exec** — local commands in sandbox
4. **Danger** — network, secrets, deploy, force-push (human gate)

Workers inherit *less* than the parent, never more.
