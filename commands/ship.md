---
name: ship
description: Run agentloop ship-gate before declaring the task done
---

# /ship

1. Invoke `ship-gate`.
2. Run the narrowest honest external checks for the change.
3. If red: return structured failures and continue fixing.
4. If green: outcome-first summary of what shipped and residual risk.
5. If no gate exists: state the gap and propose the smallest check.
