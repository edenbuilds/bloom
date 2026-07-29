# agentloop Doctrine

The unit of leverage in 2026 is not a clever prompt. It is the **harness**: the loop, tools, memory, permissions, budgets, and verification that turn a model call into a system that ships.

## The stack

| Layer | Question | Failure mode if ignored |
|---|---|---|
| Prompt engineering | What should I say? | Brittle one-shots |
| Context engineering | What should the model see? | Lost-in-the-middle, cache thrash |
| Harness engineering | What system wraps the model? | Unbounded loops, unsafe tools |
| Loop engineering | When do we act / verify / stop? | Infinite vibes, fake "done" |

## Non-negotiables

### 1. Code owns control flow
Assign looping, branching, sequencing, and stop conditions to code. Invoke the LLM where reasoning or generation is needed. "LLM-as-orchestrator for everything" produces token explosion and control-flow hallucination.

### 2. External verification
The model does not grade its own exam alone. Done means tests pass, types check, lints clean, or an explicit human gate. Lint messages should be actionable enough to be the next prompt.

### 3. Surgical swarming
Subagents earn their keep for (a) true parallelism and (b) context isolation. Each child gets a rebuilt scoped context and least-privilege tools. Results return as structured summaries, not transcript dumps. Cap depth and spawn count.

### 4. Council without cosplay
For consequential decisions: run independent lenses on the same evidence, persist first-round analyses, then synthesize. Preserve dissent. Lenses are methods (first-principles, ship-density, scale-product) — never celebrity impersonations.

### 5. Stop conditions
Every loop declares: success signal, max turns, no-progress detector, and escalation path. "The model said it was done" is not a stop condition.

### 6. Scope discipline
Finish the whole asked task. Do not quietly widen, narrow, or transform it. If the ask seems wrong, say so in one sentence and continue with the ask unless blocked.

### 7. Narration diet
Before first tools: one sentence. Mid-flight: only on important finds or direction changes. Finish: lead with outcome.

## Plan-Execute-Verify (PEV)

```text
PLAN     → concrete steps + done-definition + verify command
EXECUTE  → smallest reversible slice
VERIFY   → external gate (test/lint/type/diff)
         → fail? feed structured error back into EXECUTE
         → pass? next slice or STOP
```

## Six-layer harness checklist

1. **Provider** — model API abstraction
2. **Agent loop** — call → inspect → tool → append → repeat
3. **Tool registry** — schema-validated, permissioned tools
4. **Context manager** — budgets, compaction, handoff artifacts
5. **Sandbox** — isolated execution
6. **Permissions** — approve/block matrix + hooks

## When to escalate

| Signal | Move |
|---|---|
| Single file / clear ask | Single agent |
| Multi-step feature | PEV |
| Consequential product/arch tradeoff | Warroom council |
| Wide independent investigation | Swarm (capped) |
| Unattended long-horizon | Full harness + budgets + hooks |
