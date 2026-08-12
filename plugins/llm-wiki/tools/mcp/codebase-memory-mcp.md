# Codebase Memory MCP

Status: active  
Checked: 2026-08-13  
Typical scope: project configuration plus user-installed native runtime

## Need

Provide structural code discovery, architecture views, impact analysis, call/data-flow tracing, and persistent local indexing without sending the repository to a hosted service.

## Authoritative sources

- Repository and installation: https://github.com/DeusData/codebase-memory-mcp
- Latest release: https://github.com/DeusData/codebase-memory-mcp/releases/latest
- Codex MCP configuration: https://developers.openai.com/codex/mcp/

## Selection

- Implementation: DeusData/codebase-memory-mcp.
- Checked release: `v0.10.2`, published 2026-08-11.
- License: MIT.
- Runtime: native executable; Windows, macOS, and Linux releases are provided.
- Transport: local stdio.
- Authentication: none.

The runtime reads project source and stores local graph/index state. It can also write supported agent configuration during its own installer flow. A target project should keep an explicit project-scoped Codex entry and restrict `CBM_ALLOWED_ROOT` to that repository root.

## Installation

### Runtime

Use the current upstream installer only after inspecting it and checking the latest release/checksums.

- macOS/Linux: download and inspect the current `install.sh`, then run it.
- Windows: download and inspect the current `install.ps1`, unblock it if required, then run it.
- Manual installation: download the matching latest release archive, verify its checksum, extract it, and run the bundled installer.

The installer chooses the runtime location. Discover the actual executable path on each machine instead of copying a machine-specific path.

### Project configuration

Add an ignored project entry equivalent to:

```toml
[mcp_servers.codebase-memory-mcp]
command = "<absolute-path-to-codebase-memory-mcp>"
env = { CBM_ALLOWED_ROOT = "<absolute-project-root>" }
default_tools_approval_mode = "prompt"
```

Use an absolute executable path and repository root appropriate to the machine. Do not copy the Windows paths to another machine.

## Update

The native project intentionally updates through the installer beside the executable. Running `codebase-memory-mcp update` prints the exact external installer command; run that installer after checking the current release and checksums. Package-manager installations instead use their package manager's current upgrade command.

After updating:

1. Restart open Codex sessions.
2. Confirm `codebase-memory-mcp --version` matches the reviewed release.
3. Confirm the project MCP entry still resolves to the active executable.
4. Re-run project listing, architecture lookup, and index coverage checks.

## Verification

- Latest reviewed release: `v0.10.2`.
- Effective transport: stdio.
- Allowed root: the target repository only.
- Required smoke test: list projects, index the target repository if absent, then retrieve architecture and coverage without exposing files outside the allowed root.

## Removal and rollback

Remove the project table from the ignored `.codex/config.toml` to disconnect this repository. Run the upstream `uninstall` command only when removing the user-installed runtime and review its list of owned configuration/index data before confirmation.

## Update history

- 2026-08-13 - Reviewed reusable installation and update guidance against upstream `v0.10.2`.
