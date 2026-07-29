#!/usr/bin/env bash
# Validate agentloop plugin structure for Cursor / Claude / Codex manifests.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
fail=0

need() {
  if [[ ! -e "$1" ]]; then
    echo "MISSING $1"
    fail=1
  else
    echo "OK $1"
  fi
}

need "$ROOT/.cursor-plugin/plugin.json"
need "$ROOT/.claude-plugin/plugin.json"
need "$ROOT/.codex-plugin/plugin.json"
need "$ROOT/AGENTS.md"
need "$ROOT/README.md"

for f in "$ROOT"/agents/*.md; do need "$f"; done
for d in "$ROOT"/skills/*; do need "$d/SKILL.md"; done
for f in "$ROOT"/commands/*.md; do need "$f"; done
for f in "$ROOT"/rules/*.mdc; do need "$f"; done

python3 - <<'PY' "$ROOT" || fail=1
import json, sys
from pathlib import Path
root = Path(sys.argv[1])
for rel in ['.cursor-plugin/plugin.json', '.claude-plugin/plugin.json', '.codex-plugin/plugin.json']:
    json.loads((root/rel).read_text())
    print('JSON OK', rel)
# skill frontmatter name must match folder
for skill in (root/'skills').iterdir():
    if not skill.is_dir():
        continue
    text = (skill/'SKILL.md').read_text().split('---')
    assert len(text) >= 3, skill
    fm = text[1]
    assert f'name: {skill.name}' in fm, (skill, fm)
print('Skill names OK')
PY

if [[ "$fail" -ne 0 ]]; then
  echo "VALIDATION FAILED"
  exit 1
fi
echo "VALIDATION PASSED"
