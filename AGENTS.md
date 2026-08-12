# Project Instructions

This repository is a lightweight project-development knowledge base inspired by plain Markdown workflows. Treat it as a learning and operating system, not a diary.

## Before changing files

1. Read `README.md` and `knowledge-workflow.md`.
2. Search `principles/`, `projects/`, `playbooks/`, `skills/`, and `mcp/` for an existing record.
3. Prefer updating the existing owner document over creating a duplicate.

## When recording knowledge

- Put generalizable thinking in `principles/`, project facts in `projects/`, repeatable operations in `playbooks/`, executable workflows in `skills/`, and external tool configuration in `mcp/`.
- Use the narrowest template under `templates/`.
- Keep facts, decisions, commands, and assumptions separate.
- Never commit secrets, tokens, private keys, or production data.
- Update indexes when adding a record.
- Mark uncertain content as `draft` and add a verification task.

## When adding automation

- Keep scripts deterministic and idempotent where possible.
- Make credentials environment-based.
- Include a dry-run or validation mode for destructive or production-facing actions.
- Document required external tools in the relevant runbook.
