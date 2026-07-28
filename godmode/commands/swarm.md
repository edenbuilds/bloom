---
name: swarm
description: Launch a capped subagent swarm for parallel independent work
---

# /swarm

1. Partition the work into independent tasks.
2. Invoke `subagent-swarm` with defaults max_workers=3, max_depth=2.
3. Collect structured returns; merge; run `ship-gate` on combined artifacts.
4. Kill/steer any no-progress workers; cleanup when done.
