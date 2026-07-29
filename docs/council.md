# Warroom Council

The council is competence-bounded analysis, not a panel of celebrity cosplay.

## Protocol

1. Freeze a **decision snapshot**: question, options, evidence claims, constraints, deadline, reversibility.
2. Run each selected lens **independently** on the same snapshot (no peer leakage).
3. Each lens must return: findings, citations, assumptions, exclusions, confidence, strongest counterargument.
4. Persist first-round outputs under `.agentloop/council/` immutably.
5. Synthesize: common ground, true dissent, options, tradeoffs, reversibility, tests required, decision required.
6. Founder/user owns the final call. agentloop does not silently decide consequential forks.

## Default lenses

- **first-principles** — what is physically/logically necessary?
- **ship-density** — what maximizes shipped value per unit time/risk?
- **scale-product** — what compounds distribution, retention, and system leverage?

Add `verifier` as a fourth lens when the decision is a technical design review.
