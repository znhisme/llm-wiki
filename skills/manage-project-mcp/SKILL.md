---
name: manage-project-mcp
description: Find, evaluate, install, update, remove, and document MCP servers for a software project using the latest llm-wiki method, current authoritative sources, and least privilege. Use only when the user explicitly asks to manage an MCP, explicitly changes MCP entries in `.codex/config.toml`, or invokes `$manage-project-mcp`; plugin installation alone must never start or install an MCP.
---

# Manage Project MCP

Treat MCP configuration as a current external dependency and trust boundary. Never select or install a server from a static catalog in this repository.

## Workflow

1. Locate `.agents/llm-wiki/llm-wiki.mjs` in the target project, otherwise use the plugin's `../../scripts/llm-wiki.mjs`. Run `node <cli> sync --json` unless offline use is explicit. Online GitHub `main` wins over cached or bundled fallback references.
2. Read the relevant current method or bundled reference:
   - selection -> `references/discovery.md`
   - installation -> `references/installation.md`
   - update, audit, or removal -> `references/updates.md`
3. State the capability gap and inspect existing local tools and configured MCP servers.
4. Research the current official Codex MCP documentation and the candidate server's authoritative documentation, source, releases, ownership, license, and security guidance. Do not rely on remembered commands.
5. Compare current options by capability fit, maintenance, transport, authentication, data exposure, tool permissions, runtime, and removal path.
6. Propose the selected server and scope before changing the project. Preserve unrelated `.codex/config.toml` content.
7. Keep credential values outside tracked files. Configure variable names or the current OAuth flow only.
8. Install or update using the current authoritative procedure, then verify initialization, one read-only capability, approval behavior for writes, and rollback/removal.
9. Create or update the target project's MCP record. Include source URLs and the date checked; never copy a secret.
10. When editing this repository's MCP guidance, keep it provider-neutral and update this skill if the workflow, trigger conditions, safety boundary, or record schema changed.

## Guardrails

- Do not add concrete MCP names, endpoints, package coordinates, or pinned profiles to this knowledge repository.
- Do not start, install, or authenticate an MCP merely because this plugin or skill is present.
- Do not overwrite an existing TOML file; parse or carefully merge the relevant table.
- Do not install a broad MCP when a local CLI, API, or narrower server already covers the need.
- Do not claim an MCP is current until its authoritative source was checked in the same task.
- Treat new tools or broader permissions as a new security review.

## Reference

Read `references/review-checklist.md` before finishing an install, update, or MCP documentation change. The bundled method references mirror this repository's `mcp/` documentation so the installed skill remains usable outside this repository.
