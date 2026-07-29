#!/usr/bin/env bash
# agentloop session start hook — advisory only; never fails the session hard.
set -euo pipefail
echo "[agentloop] harness online — council/swarm/pev skills available"
if [[ -d .agentloop ]]; then
  echo "[agentloop] found existing .agentloop/ state"
else
  echo "[agentloop] tip: multi-step work should create .agentloop/goal.md"
fi
exit 0
