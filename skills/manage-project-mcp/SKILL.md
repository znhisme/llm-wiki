---
name: manage-project-mcp
description: Find, evaluate, install, update, remove, and document MCP servers for a software project using current authoritative sources and least-privilege configuration. Use whenever a user asks to add, configure, install, upgrade, replace, audit, or troubleshoot an MCP; whenever `.codex/config.toml` MCP entries are added or changed; and whenever files under this repository's `mcp/` directory are created or modified. Also use during new-project setup when MCP capabilities are being selected.
---

# Manage Project MCP

Treat MCP configuration as a current external dependency and trust boundary. Never select or install a server from a static catalog in this repository.

## Workflow

1. Read the relevant bundled reference:
   - selection -> `references/discovery.md`
   - installation -> `references/installation.md`
   - update, audit, or removal -> `references/updates.md`
2. State the capability gap and inspect existing local tools and configured MCP servers.
3. Research the current official Codex MCP documentation and the candidate server's authoritative documentation, source, releases, ownership, license, and security guidance. Do not rely on remembered commands.
4. Compare current options by capability fit, maintenance, transport, authentication, data exposure, tool permissions, runtime, and removal path.
5. Propose the selected server and scope before making an installation that changes external or user-level state. For an explicitly requested project installation, preserve unrelated `.codex/config.toml` content.
6. Keep credential values outside tracked files. Configure variable names or the current OAuth flow only.
7. Install or update using the current authoritative procedure, then verify initialization, one read-only capability, approval behavior for writes, and rollback/removal.
8. Create or update the target project's MCP record from `references/record-template.md`. Include source URLs and the date checked; never copy a secret.
9. When editing this repository's MCP guidance, keep it provider-neutral and update this skill if the workflow, trigger conditions, safety boundary, or record schema changed.

## Guardrails

- Do not add concrete MCP names, endpoints, package coordinates, or pinned profiles to this knowledge repository.
- Do not overwrite an existing TOML file; parse or carefully merge the relevant table.
- Do not install a broad MCP when a local CLI, API, or narrower server already covers the need.
- Do not claim an MCP is current until its authoritative source was checked in the same task.
- Treat new tools or broader permissions as a new security review.

## Reference

Read `references/review-checklist.md` before finishing an install, update, or MCP documentation change. The bundled method references mirror this repository's `mcp/` documentation so the installed skill remains usable outside this repository.
