---
name: pev-cycle
description: Plan-Execute-Verify cycle for feature work. Separates planning from execution and enforces external verification.
---

# PEV Cycle

1. **Plan** — steps, risks, verify command, slice order.
2. **Execute** — one slice; no speculative files.
3. **Verify** — run external gate; on fail, treat the error as the next prompt.
4. Repeat until success or escalation.

Do not verify by asking the model to re-read its own output alone.

