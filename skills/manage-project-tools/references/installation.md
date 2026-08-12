# Install And Verify A Project Tool

1. Re-check the catalog record and current authoritative installation source.
2. Inspect existing configuration and preserve unrelated settings.
3. Choose project scope by default; use user/global scope only when intentionally shared.
4. Review install scripts, requested permissions, credentials, network/data access, generated files, and lifecycle behavior.
5. Keep secret values outside tracked files and durable command history.
6. Install through the mechanism appropriate to the classification.
7. Re-read effective configuration and inventory generated state.
8. Add ignore rules for machine-local configuration, downloaded content, indexes, caches, or locks when the project does not intentionally version them.
9. Run one representative smoke test and test approval behavior for write-capable actions.
10. Record scope, version/revision, sources, verification, update path, and removal/rollback under `projects/<project>/tools/`.

For an MCP, also read the current official Codex MCP documentation and `tools/mcp/installation.md`. For a plugin, use its host's official marketplace/update flow. For a skill collection, inspect the installed instructions before relying on them.
