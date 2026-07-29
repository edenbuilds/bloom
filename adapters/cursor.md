# Cursor adapter

1. Install via **Customize → Plugins** pointing at this directory (needs `.cursor-plugin/plugin.json`).
2. Or run `./scripts/install.sh` into a project to copy skills/rules.
3. Agents load from `agents/`; commands from `commands/`; rules from `rules/*.mdc`.
4. Hooks: `hooks/hooks.json` → `sessionStart` advisory script.

Marketplace multi-plugin repos can list agentloop with `"source": "agentloop"`.
