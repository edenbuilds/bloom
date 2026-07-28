#!/usr/bin/env bash
# GODMODE session start hook — advisory only; never fails the session hard.
set -euo pipefail
echo "[godmode] harness online — council/swarm/pev skills available"
if [[ -d .godmode ]]; then
  echo "[godmode] found existing .godmode/ state"
else
  echo "[godmode] tip: multi-step work should create .godmode/goal.md"
fi
exit 0
