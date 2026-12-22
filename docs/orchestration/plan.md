# Implementation Plan: Add `power` and `modulo`

## Goal

Extend the math library with `power(a, b)` and `modulo(a, b)`. When `b` is
zero, `modulo(a, b)` must throw `RangeError`, matching the existing
`divide`-by-zero behavior. Deliver the change through the orchestrated
plan → human approval → implementation → validation workflow.

## Scope

### In scope

- Add the production implementation and exports in `src/math.js`.
- Add focused unit tests in `test/math.test.js`.
- Run the existing test command, `npm test`.
- Record the completed work and validation in
  `docs/orchestration/handoff.md` after implementation.

### Out of scope

- Changes to CI, workflows, agent definitions, package configuration, or
  unrelated source and test behavior.
- Changes to the public API beyond `power` and `modulo`.
- Documentation updates outside the orchestration artifacts.

## Phases

1. **Human approval gate**
   - Review this plan and approve it before any implementation begins.
   - No source or test files are changed before approval.

2. **Implementation and tests**
   - Implementer updates only `src/math.js`.
   - Tester updates only `test/math.test.js`.
   - Add tests for normal `power` results, normal `modulo` results, and the
     `RangeError` zero-divisor case.
   - These tasks may run in parallel because their file scopes do not overlap
     and the tester can work from this plan's acceptance criteria.

3. **Validation**
   - Reviewer compares the diff with this plan and runs `npm test`.
   - Confirm that each agent respected its assigned file scope.
   - If validation fails twice consecutively, stop and report the failures,
     evidence, attempted fixes, and recommendation to the human.

4. **Handoff**
   - Implementer records agents, files changed, decisions, test results, and
     remaining risks in `docs/orchestration/handoff.md`.
   - Confirm the handoff matches the final diff before presenting the result.

## Ownership

| Work item | Owner | Allowed files |
|---|---|---|
| Plan | Planner/orchestrator | `docs/orchestration/plan.md` |
| Math implementation | Implementer | `src/math.js` |
| Unit tests | Tester | `test/math.test.js` |
| Validation | Reviewer | No file changes |
| Final audit and handoff | Implementer | `docs/orchestration/handoff.md` |

The orchestrator coordinates work and does not edit implementation or test
files.

## Dependencies

- Human approval is required before implementation.
- The implementer and tester both depend on the acceptance criteria above.
- Reviewer validation depends on both implementation and tests being complete.
- Handoff depends on the final diff and reviewer results.
- `npm test` must remain the validation command.

## Parallelization

- After approval, implementation and test authoring can run concurrently:
  `src/math.js` and `test/math.test.js` are disjoint scopes.
- Reviewer validation and handoff are sequential after both tasks finish.
- Any work requiring the other task's output must be serialized and explicitly
  handed off rather than inferred from an incomplete file.

## Acceptance Criteria

- `power(a, b)` is available through the library's existing API/export style
  and returns the expected result for representative integer inputs.
- `modulo(a, b)` is available through the same API/export style and returns the
  remainder for representative inputs.
- `modulo(a, 0)` throws `RangeError`, consistent with `divide(a, 0)`.
- Existing behavior remains intact.
- `npm test` passes.
- The diff contains only the planned implementation, tests, and orchestration
  handoff changes.
- Reviewer reports PASS with test evidence and no unresolved scope violation.

## Rollback

If implementation or validation cannot be completed safely, stop after the
allowed retry limit and obtain a human decision. For a rollback, restore only
the implementation and test changes from this work (for example,
`src/math.js` and `test/math.test.js`), preserve this approved plan and any
accurate audit evidence, then rerun `npm test`. If the reviewer identifies a
correctable defect, the human may instead authorize another implementation
attempt; after two consecutive failures, escalate rather than continuing.
