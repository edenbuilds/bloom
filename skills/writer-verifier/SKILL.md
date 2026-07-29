---
name: writer-verifier
description: Separate authoring from checking. Use writer-verifier pattern for high-stakes diffs and reviews.
---

# Writer-Verifier

1. Writer produces the change against the plan.
2. Verifier gets the diff + gate commands, not the writer's self-grade.
3. Writer fixes from structured verifier output.
4. Stop when verifier gates pass or escalate.

Do not let the same context rubber-stamp itself without tools.

