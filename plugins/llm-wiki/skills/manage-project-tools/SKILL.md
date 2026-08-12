---
name: manage-project-tools
description: Find, evaluate, install, update, remove, and document project-development tools including MCP servers, skill collections, plugins, frameworks, CLIs, and libraries using current authoritative sources and least privilege. Use when the user asks to manage one of these tools, changes related project configuration, edits the `tools/` catalog, or invokes `$manage-project-tools`.
---

# Manage Project Tools

Treat every external tool as a current dependency and trust boundary. Use the catalog as a research starting point, then re-check the authoritative source before installation. Never assume that a record's command or version is still current.

## Workflow

1. Locate `.agents/llm-wiki/llm-wiki.mjs` in the target project, otherwise use the plugin's `../../scripts/llm-wiki.mjs`. Run `node <cli> sync --json` unless offline use is explicit. Online GitHub `main` wins over cached or bundled fallback references.
2. Read the relevant current method or bundled reference:
   - selection -> `references/selection.md`
   - installation -> `references/installation.md`
   - update, audit, or removal -> `references/updates.md`
3. Classify every requested dependency before installation: MCP server, skill collection, plugin, framework, CLI, library, or other helper. Do not force a repository into MCP configuration because the user grouped it with MCPs.
4. For a skill collection, use `$manage-project-skills` or the current official installer; for plugins, use the host marketplace flow; for frameworks, CLIs, and libraries, use the current package or vendor instructions.
5. State the capability gap and inspect existing local tools before adding another dependency.
6. Research the current official documentation, source repository, releases, ownership, license, and security guidance. Do not rely on remembered commands.
7. Compare options by capability fit, maintenance, transport/runtime, authentication, data exposure, permissions, operating-system support, and removal path.
8. Propose the selected tool and scope before changing the project. Preserve unrelated configuration.
9. Keep credential values outside tracked files. Configure variable names or the current OAuth flow only.
10. Install or update using the current authoritative procedure, then verify initialization, one representative capability, approval behavior for writes, generated-state ignore rules, and rollback/removal.
11. Create or update the target project's tool record under `projects/<project>/tools/`. Include classification, source URLs, date checked, selected version/revision, scope, trust boundary, verification, and removal path; never copy a secret.
12. When editing the catalog or its method guidance, keep reusable instructions in `tools/` and update this skill if the workflow, trigger conditions, safety boundary, classification rule, or record schema changed.

## Guardrails

- Do not add secrets, machine-specific paths, or ready-made project credentials to the catalog.
- Do not describe agent skills, CLIs, plugins, frameworks, or libraries as MCP servers. Classify first, then use the correct installation/update mechanism.
- Do not start, install, or authenticate any tool merely because this plugin or skill is present.
- Do not overwrite an existing TOML file; parse or carefully merge the relevant table.
- Do not install a broad MCP when a local CLI, API, or narrower server already covers the need.
- Do not claim an MCP is current until its authoritative source was checked in the same task.
- Treat new tools or broader permissions as a new security review.
- Keep project-local runtime configuration, downloaded skills, indexes, caches, and lock state ignored unless the repository explicitly chooses to version them.

## Reference

Read `references/review-checklist.md` before finishing an install, update, or catalog documentation change. For MCP-specific work, also read the current `tools/mcp/` method so the generic workflow and protocol-specific requirements are both applied.
