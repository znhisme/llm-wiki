# shadcn Registry MCP

Status: active  
Checked: 2026-08-13  
Typical scope: project

Aliases: shadcn MCP, shadcn Registry MCP, shadcn registry server

## Need

Browse, search, inspect examples from, and install items from shadcn-compatible registries when building projects that use a `components.json` registry configuration.

## Authoritative sources

- MCP documentation: https://ui.shadcn.com/docs/mcp
- Registry MCP documentation: https://ui.shadcn.com/docs/registry/mcp
- Codex MCP configuration: https://developers.openai.com/codex/mcp/

## Selection

- Implementation: shadcn CLI MCP server.
- Checked CLI version: `4.17.0` on 2026-08-13.
- Transport: local stdio through Node.js/npx.
- Authentication: none for the standard public registry. Private registries use environment-variable headers configured in `components.json`.

The server can read configured registry indexes and install registry items into a target project. Installation tools therefore have project write capability and remain approval-gated.

## Installation

The official Codex configuration is:

```toml
[mcp_servers.shadcn]
command = "npx"
args = ["shadcn@latest", "mcp"]
default_tools_approval_mode = "prompt"
```

On Windows, `npx.cmd` may be required when the client does not resolve the PowerShell shim.

No additional registry configuration is needed for the standard shadcn/ui registry. Add private or third-party registries to the target UI project's `components.json`, using environment variables for secrets.

## Update

The project intentionally uses `shadcn@latest`; a fresh MCP process resolves the current CLI release. Before accepting a new release:

1. Read the current shadcn changelog and MCP documentation.
2. Run `npx shadcn@latest --version`.
3. Restart Codex so it starts a fresh MCP process.
4. Re-run registry listing/search and inspect an example.
5. Test an installation only in a disposable or reviewed UI project.

Pin a version only when a breaking change requires a controlled migration, and record the pin plus removal trigger here.

## Verification

- MCP process starts through `npx shadcn@latest mcp` or the Windows `npx.cmd` equivalent.
- Registry listing/search tools are visible.
- The standard registry can be queried without credentials.
- Write-capable installation remains approval-gated.

## Removal and rollback

Remove the `mcp_servers.shadcn` table from the ignored `.codex/config.toml` and restart Codex. Registry items already written into another project are ordinary project files and must be reverted through that project's version control.

## Update history

- 2026-08-13 - Reviewed the reusable official `@latest` MCP configuration; checked CLI `4.17.0`.
