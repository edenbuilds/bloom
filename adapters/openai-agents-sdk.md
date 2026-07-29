# OpenAI Agents SDK adapter

Map agentloop roles to SDK primitives:

| agentloop | SDK |
|---|---|
| Overmind | Manager agent |
| Specialist lenses / verifier / swarm workers | `Agent.as_tool()` (default) |
| Policy/security lane ownership | `handoff` |
| Ship gate | code-orchestrated verify step after agent run |
| Caps | enforce in Python/TS — do not rely on prompt alone |

Pattern:

```text
overmind = Agent(tools=[first_principles.as_tool(), ship_density.as_tool(), ...])
while not gate.pass:
    result = Runner.run(overmind, state)
    gate = run_tests()
```

Keep orchestration in code for stop conditions and budgets.
