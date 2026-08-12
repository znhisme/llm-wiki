# Review And Update MCP Installations

Status: active

Treat an MCP update as a capability and trust-boundary review, not only a package upgrade.

## Review

1. Inventory currently configured servers and their scope without printing credentials.
2. Re-open each server's current authoritative documentation and release/security history.
3. Compare transport, authentication, permissions, tools, configuration keys, runtime requirements, and breaking changes with the installed record.
4. Remove servers that are unused, abandoned, duplicated, or broader than the project now needs.
5. Plan rollback for configuration and runtime changes before updating.

## Update and verify

Follow the current upstream procedure. Preserve unrelated project configuration. Repeat initialization, read-only capability, approval, and relevant write-path tests after the change.

Update the project record with the review date, old and new version or source revision when available, material permission changes, verification evidence, and the next review trigger.

Do not maintain update commands in this repository. They become stale and may be unsafe for a different package manager, transport, or authentication model.
