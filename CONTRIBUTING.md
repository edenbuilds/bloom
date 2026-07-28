# Contributing to GODMODE

Thanks for helping make harness engineering a commons.

## Principles

- Prefer **code-enforced** invariants over longer prompts.
- Keep skills short; put deep references in `docs/` / `references/`.
- Method lenses only — **no celebrity impersonation**.
- Every behavior change should update doctrine **or** a skill — not only the README.

## Dev loop

```bash
./scripts/validate.sh
```

## PR shape

1. What law / skill / adapter changed?
2. Why does this reduce failure in production agents?
3. How did you validate (`validate.sh`, manual host install, etc.)?

## Good first issues

- Additional host adapters
- Better stop-condition examples
- Eval fixtures for council / swarm behavior
- Translations of doctrine into non-English READMEs
