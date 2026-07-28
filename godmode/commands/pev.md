---
name: pev
description: Run a Plan-Execute-Verify loop until external gates pass
---

# /pev

1. Invoke `pev-cycle`.
2. Publish the plan and verify command before editing.
3. Execute one slice at a time.
4. Verify externally; feed failures back as structured prompts.
5. Stop on green gate or human escalation.
