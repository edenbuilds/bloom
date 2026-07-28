# Example: PEV run log

## Goal
Add rate limiting to `POST /api/signup`.

## Plan
1. Add token-bucket middleware
2. Wire to signup route
3. Unit tests for 429 path
4. Verify: `npm test -- rate-limit`

## Execute
- patch `src/middleware/rateLimit.ts`
- patch `src/routes/signup.ts`
- add `tests/rateLimit.test.ts`

## Verify
```text
$ npm test -- rate-limit
 PASS  tests/rateLimit.test.ts
Tests: 4 passed
```

## Outcome
Ship-gate green. Residual risk: redis backend not yet; in-memory OK for single node.
