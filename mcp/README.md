# MCP Knowledge

This directory contains the method for finding, evaluating, installing, updating, and documenting MCP servers. It deliberately contains no MCP catalog, pinned server, package name, endpoint, or ready-made project configuration.

MCP availability and installation details change. Always research the current capability at the time a project needs it, verify the server through its current authoritative source, and install it only into the intended scope.

Start each installation or update by re-reading the current [official Codex MCP documentation](https://developers.openai.com/codex/mcp/), then verify the chosen server through its own current authoritative sources.

## Workflow

1. [Discover and select](discovery.md) a current MCP for a concrete project need.
2. [Install and verify](installation.md) it using current authoritative instructions.
3. [Review and update](updates.md) installed MCPs against their current source.
4. Add a project-local record from [the record template](record-template.md) without copying secrets.

Use `$manage-project-mcp` whenever performing this workflow or changing any document in this directory.
