---
name: opus-prompting
description: Apply Claude Opus 5 agentic prompting patterns: narration diet, scope control, subagent caps, and thinking-disabled mitigations.
---

# Opus Prompting

From Anthropic's Opus 5 prompting guide:

- Conciseness: ask for brief focused responses explicitly; effort ≠ verbosity.
- Narration: one sentence before first tools; updates on important turns; outcome-first finish.
- Scope: deliver asked scope; one-sentence challenge then continue; finish whole task.
- Subagents: only large independent parallel work; no self-verify spawns; keep counts low.
- Self-correction: do not add double-check theater; narrate corrections only when user-impacting.
- Thinking disabled: prefer thinking on + lower effort; if disabled, allow a brief sentence before tools, refuse fake tool text, ban internal XML tags in user output.
- Reviews: ask to report all real issues, then filter — do not pre-emptively say "only high severity" if you want recall.

