#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
fail=0
check() {
  if [[ ! -e "$ROOT/$1" ]]; then echo "FAIL missing $1"; fail=1; else echo "OK $1"; fi
}
echo "== E1 manifests =="
check .cursor-plugin/plugin.json
check .claude-plugin/plugin.json
check .codex-plugin/plugin.json
echo "== E2 skills =="
for s in godmode-core warroom-council harness-design agent-loop subagent-swarm pev-cycle context-compact opus-prompting ship-gate writer-verifier; do
  check "skills/$s/SKILL.md"
done
echo "== E3 commands =="
for c in godmode warroom swarm pev ship; do check "commands/$c.md"; done
echo "== E4 anti-cosplay =="
# Allow anti-cosplay guardrails ("never impersonate"); fail only on roleplay claims.
if rg -n -i 'i am (elon|sam altman|andrej karpathy|andrej|karpathy)|as elon musk|as sam altman' "$ROOT/agents" "$ROOT/skills" >/dev/null; then
  echo "FAIL celebrity roleplay language found"; fail=1
else
  echo "OK no celebrity roleplay"
fi
echo "== E5 examples =="
check examples/warroom-decision.md
check examples/pev-run.md
check examples/swarm-returns.yaml
echo "== E6 doctrine =="
check MANIFESTO.md
check docs/doctrine.md
check docs/LANDSCAPE.md
check docs/SCOPE.md
check docs/COMPARISON.md
check docs/harnesses.md
if [[ "$fail" -ne 0 ]]; then echo "EVALS FAILED"; exit 1; fi
echo "EVALS PASSED"
