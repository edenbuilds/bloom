# GODMODE evals (fixture-level)

These are **structural evals** — they prove the kit ships the laws, not that a model scored 100 on SWE-bench.

## Cases

| ID | Law under test | Check |
|---|---|---|
| E1 | Portable kit | manifests exist for cursor/claude/codex |
| E2 | Skill surface | 10 required skills present |
| E3 | Command surface | godmode/warroom/swarm/pev/ship |
| E4 | Anti-cosplay | agents never claim to be named celebrities |
| E5 | Examples | warroom/pev/swarm examples exist |
| E6 | Doctrine | MANIFESTO + doctrine + landscape |

Run:

```bash
./evals/run.sh
```
