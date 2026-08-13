# Install And Verify An MCP

Status: active

## Before changing configuration

1. Use `$install-project-tools` for a concrete cataloged MCP and read the current [official Codex MCP documentation](https://developers.openai.com/codex/mcp/) plus the chosen server's authoritative installation source.
2. Inspect the target project's existing `.codex/config.toml` and the current user-level Codex configuration. Preserve unrelated settings.
3. Choose scope deliberately:
   - project scope for a capability tied to one trusted repository;
   - user scope only for a capability intentionally shared across projects.
4. Define credentials as environment variable names or an OAuth flow. Never write secret values into repository files or commands that will persist in history.
5. Prefer least privilege: enable only required tools and keep write-capable tools behind appropriate approval.

## Install

Use the current command or configuration shape from authoritative documentation. Merge structured TOML rather than overwriting an existing configuration. Pin a version only when the server's current maintenance and security guidance makes that appropriate; document why and how it will be updated.

## Verify

1. List the configured MCP servers in the target Codex host.
2. Restart or reload the relevant Codex client when required by current documentation.
3. Confirm initialization succeeds without exposing credentials.
4. Run one read-only smoke test for the exact capability gap.
5. Test approval behavior before using any write-capable tool.
6. Record the installed scope, source, version or revision if applicable, verification result, and removal path in the target project.

Installation is incomplete until verification and project documentation are both complete.
