# Project Instructions

This repository is a lightweight project-development knowledge base inspired by plain Markdown workflows. Treat it as a learning and operating system, not a diary.

## Before changing files

1. Read `README.md` and `knowledge-workflow.md`.
2. Search `principles/`, `preferences/`, `projects/`, `playbooks/`, `skills/`, and `mcp/` for an existing record.
3. Prefer updating the existing owner document over creating a duplicate.

## When recording knowledge

- Put generalizable thinking in `principles/`, evidence-backed recurring choices in `preferences/`, project facts in `projects/`, repeatable operations in `playbooks/`, executable workflows in `skills/`, and provider-neutral MCP management guidance in `mcp/`.
- Use the narrowest template under `templates/`.
- Keep facts, decisions, commands, and assumptions separate.
- Never commit secrets, tokens, private keys, or production data.
- Update indexes when adding a record.
- Mark uncertain content as `draft` and add a verification task.

## When working with MCP

- Use `$manage-project-mcp` before adding, installing, updating, replacing, removing, or troubleshooting an MCP.
- Also use `$manage-project-mcp` before changing files under `mcp/` or MCP entries in a project's `.codex/config.toml`.
- Research current official Codex and upstream documentation in the same task. Do not use a remembered or repository-pinned MCP catalog.
- Keep this repository's `mcp/` directory provider-neutral: no concrete server names, package coordinates, endpoints, profiles, or ready-made configurations.
- When the MCP workflow or record schema changes, update `skills/manage-project-mcp/` in the same change.

## When adding automation

- Use cross-platform Node.js 18+ for repository scripts. Do not add platform-specific PowerShell, Bash, or batch entrypoints unless they are thin optional wrappers around the Node CLI.
- Keep scripts deterministic and idempotent where possible.
- Make credentials environment-based.
- Include a dry-run or validation mode for destructive or production-facing actions.
- Document required external tools in the relevant runbook.

## Plugin boundary

- Keep `plugins/llm-wiki` skill-only: no bundled MCP server, app, connector, lifecycle hook, or startup command.
- Keep every bundled skill's `policy.allow_implicit_invocation` set to `false`.
- Use `node scripts/llm-wiki.mjs plugin sync` after changing root skills or bundled knowledge, then validate exact parity.
- Fetch current GitHub `main` knowledge by default at invocation time; use plugin-bundled knowledge only as an explicit offline fallback.
- Do not create an Issue or PR unless the user explicitly requests that external publication and reviews the proposed content.
