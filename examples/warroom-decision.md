# Example: Warroom transcript (abridged)

> Decision: Should we split our coding agent into 8 specialist subagents for a 2-day feature?

## Snapshot
- Deadline: 48h
- Reversibility: high (branch)
- Success: feature merged, CI green
- Constraint: one engineer reviewing

## Lens: first-principles
Smallest true loop is one agent + PEV + ship-gate. Eight specialists add coordination tax without changing the gate. **Recommend: no split.** Confidence: high.

## Lens: ship-density
Parallelism only helps if work is independent. This feature is a single vertical slice. Swarm = thrash. **Ship with `/pev`.** Confidence: high.

## Lens: scale-product
Multi-agent makes sense when productizing a platform. For an internal feature, complexity doesn’t compound. **Defer swarm until harness productization.** Confidence: med.

## Synthesis
**Agreement:** do not spawn 8 agents.  
**Dissent:** none material.  
**Decision required:** run `/pev` with verify=`npm test && npm run lint`.  
**Test:** if CI stays green in <1 day, doctrine holds.
