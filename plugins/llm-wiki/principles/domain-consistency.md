# Domain Consistency

Status: active  
Scope: service-oriented applications with more than one write path

## Core idea

Keep one authoritative owner for each business invariant. Other modules may request a state change, but they must not independently re-implement the rule.

## Design checklist

1. Name the aggregate or transaction boundary that owns the invariant.
2. Define valid states and allowed transitions explicitly.
3. Put invariant checks beside the write operation that can violate them.
4. Make cross-module effects explicit through commands, events, or an outbox.
5. Make retries idempotent with a stable operation key.
6. Read back committed state in integration tests, not only mocked return values.
7. Record eventual-consistency windows and the user-visible fallback.

## Questions to ask

- Can two endpoints write the same fact with different rules?
- Can a retry create a duplicate side effect?
- Which transaction guarantees the invariant?
- What happens when a consumer is down?
- Can an operator repair the state with a documented command?
