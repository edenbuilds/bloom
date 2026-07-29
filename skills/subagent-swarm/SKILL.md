---
name: subagent-swarm
description: Spawn and manage a capped subagent swarm for parallel independent work with structured returns. Use for wide investigations or parallelizable builds.
---

# Subagent Swarm

1. Partition into independent tasks.
2. Cap workers/depth; leaves cannot spawn.
3. Fresh scoped briefs; least privilege.
4. Structured returns only.
5. Steer/kill on no-progress; cleanup sessions.

Default `max_workers=3`, `max_depth=2`.

