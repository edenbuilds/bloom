#!/usr/bin/env bash
# Publish this directory as https://github.com/edenbuilds/godmode
# Run from a machine where `gh` can create repos under edenbuilds.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if ! command -v gh >/dev/null; then
  echo "gh CLI required: https://cli.github.com/" >&2
  exit 1
fi

./scripts/validate.sh

if gh repo view edenbuilds/godmode >/dev/null 2>&1; then
  echo "Repo exists — pushing main"
  git remote remove origin 2>/dev/null || true
  git remote add origin "https://github.com/edenbuilds/godmode.git"
  git push -u origin HEAD:main
else
  echo "Creating edenbuilds/godmode and pushing"
  if [[ ! -d .git ]]; then
    git init -b main
    git add -A
    git -c user.name='edenbuilds' -c user.email='omkar1sonawane@gmail.com' \
      commit -m "feat: initial GODMODE release"
  fi
  gh repo create edenbuilds/godmode --public --source=. --remote=origin --push \
    --description "The open harness for agents that ship. Council. Loop. Verify. Done."
fi

gh repo edit edenbuilds/godmode \
  --homepage "https://github.com/edenbuilds/godmode" \
  --add-topic agents \
  --add-topic harness \
  --add-topic cursor \
  --add-topic claude \
  --add-topic codex \
  --add-topic multi-agent \
  --add-topic prompt-engineering || true

echo "Live: https://github.com/edenbuilds/godmode"
