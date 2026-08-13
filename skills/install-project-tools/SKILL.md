---
name: install-project-tools
description: Install or update a project tool only when an existing llm-wiki `tools/` record matches the user's explicit request. Use only when the user invokes `$install-project-tools` and names an MCP, skill collection, plugin, framework, CLI, or library; return unsupported when no matching record exists.
---

# Install Project Tools

Use llm-wiki as a finite, reviewed installer catalog. The catalog decides what this skill supports.

## Workflow

1. Locate `.agents/llm-wiki/llm-wiki.mjs` in the target project, otherwise use the plugin's `../../scripts/llm-wiki.mjs`. Synchronize current GitHub `main` unless the user explicitly requests offline fallback.
2. Search the synchronized `tools/` tree by requested name, aliases, classification, and described capability. Read the nearest category `README.md` and the complete matching record.
3. When no concrete matching record exists, stop and report that the tool is not supported by the current catalog. List close matches only when they are actually present. Do not research, invent, or install an undocumented alternative.
4. Re-check every authoritative URL and checked command named by the record. If the record is stale, contradictory, inaccessible, or incomplete, stop and identify the required documentation update; do not improvise an install.
5. Inspect the target project's existing configuration and generated-state policy. Preserve unrelated settings and keep secrets outside tracked files.
6. State the exact tool, scope, files, commands, permissions, and expected generated state before changing the project.
7. Install or update strictly through the record's current procedure. Apply any MCP-, skill-, plugin-, or framework-specific verification in that record.
8. Verify the installed version or revision, effective configuration, representative capability, write approvals, ignore behavior, and removal path.
9. Record project-specific adoption under `projects/<project>/tools/` only when the target project intentionally tracks llm-wiki records. Do not modify the reusable catalog during an installation request.

## Completion

Complete only when a catalog record matched, its current source was checked, installation succeeded, verification passed, and rollback is known. Otherwise return the precise unsupported or blocked reason without changing the project.

Read `references/install-checklist.md` before making changes.
