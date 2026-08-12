# MCP

MCP servers are external capabilities. They are not the source of project knowledge, and they should not be enabled merely because they are available.

## Profiles

- `profiles/core.toml`: low-risk developer documentation capability.
- `profiles/extended.toml`: reviewed examples; add servers explicitly.

Keep tokens in environment variables. Review write-capable tools and approval modes before enabling them. Project-scoped Codex MCP configuration belongs in `.codex/config.toml` for trusted projects. This repository includes its own project config and portable, non-secret profiles for new projects.

Install a profile into another project with `scripts/install-mcp.ps1 -Profile core -ProjectPath <path>`. The installer refuses to overwrite an existing `.codex/config.toml`.
