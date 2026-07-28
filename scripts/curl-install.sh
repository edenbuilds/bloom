#!/usr/bin/env bash
# GODMODE curl installer — clone/update into ./.godmode-kit and install into a target repo.
# Usage:
#   curl -fsSL https://raw.githubusercontent.com/edenbuilds/bloom/cursor/godmode-repo-a5cc/scripts/curl-install.sh | bash -s -- .
set -euo pipefail
TARGET="${1:-.}"
BRANCH="${GODMODE_BRANCH:-cursor/godmode-repo-a5cc}"
SRC_REPO="${GODMODE_REPO:-https://github.com/edenbuilds/bloom.git}"
KIT_DIR="${GODMODE_KIT_DIR:-.godmode-kit}"

echo "[godmode] installing into: $TARGET"
mkdir -p "$(dirname "$KIT_DIR")"
if [[ -d "$KIT_DIR/.git" ]]; then
  git -C "$KIT_DIR" fetch origin "$BRANCH" --depth 1
  git -C "$KIT_DIR" checkout -q FETCH_HEAD
else
  rm -rf "$KIT_DIR"
  git clone --depth 1 --branch "$BRANCH" "$SRC_REPO" "$KIT_DIR"
fi

# Prefer standalone layout (orphan branch) — kit root IS the plugin
if [[ -f "$KIT_DIR/scripts/install.sh" && -d "$KIT_DIR/skills" ]]; then
  "$KIT_DIR/scripts/install.sh" "$TARGET"
else
  echo "[godmode] unexpected kit layout" >&2
  exit 1
fi

echo
echo "[godmode] installed. In your agent chat try:"
echo "  /godmode   /warroom   /swarm   /pev   /ship"
echo "[godmode] doctrine: $KIT_DIR/MANIFESTO.md"
