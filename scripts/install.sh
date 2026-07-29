#!/usr/bin/env bash
# Install agentloop skills/rules into a host project (non-destructive where noted).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TARGET="${1:-.}"
TARGET="$(cd "$TARGET" && pwd)"

mkdir -p "$TARGET/.cursor/skills" "$TARGET/.claude/skills" "$TARGET/.agents/skills" \
  "$TARGET/.cursor/rules" "$TARGET/.agentloop"

for d in "$ROOT"/skills/*; do
  [[ -d "$d" ]] || continue
  name="$(basename "$d")"
  for dest in \
    "$TARGET/.cursor/skills/$name" \
    "$TARGET/.claude/skills/$name" \
    "$TARGET/.agents/skills/$name"
  do
    rm -rf "$dest"
    cp -R "$d" "$dest"
  done
done

cp -R "$ROOT"/rules/*.mdc "$TARGET/.cursor/rules/"

if [[ ! -f "$TARGET/AGENTS.md" ]]; then
  cp "$ROOT/AGENTS.md" "$TARGET/AGENTS.md"
  echo "Wrote $TARGET/AGENTS.md"
else
  echo "Left existing AGENTS.md (merge from $ROOT/AGENTS.md if needed)"
fi

if [[ ! -f "$TARGET/CLAUDE.md" ]]; then
  cp "$ROOT/CLAUDE.md" "$TARGET/CLAUDE.md"
fi

cat > "$TARGET/.agentloop/README.md" <<'EOF'
agentloop runtime artifacts live here: goal.md, plan.md, council/, swarm/, verify.log
EOF

echo "agentloop installed into $TARGET"
