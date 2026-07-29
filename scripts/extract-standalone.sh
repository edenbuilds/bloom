#!/usr/bin/env bash
# Extract this package into a brand-new edenbuilds/agentloop GitHub repo.
# Requires gh auth with permission to create repos under edenbuilds.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

rsync -a --exclude '.git' "$ROOT/" "$TMP/agentloop/"
cd "$TMP/agentloop"
git init -b main
git add -A
git -c user.name='edenbuilds' -c user.email='omkar1sonawane@gmail.com' commit -m "feat: initial agentloop harness plugin"
gh repo create edenbuilds/agentloop --public --source=. --remote=origin --push \
  --description "Harness engineering for agent swarms that ship. Council. Loop. Verify. Done."
echo "Published https://github.com/edenbuilds/agentloop"
