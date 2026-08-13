# Project Instructions

This repository is a lightweight project-development knowledge base inspired by plain Markdown workflows. Treat it as a learning and operating system, not a diary.

## Before changing files

1. Read `README.md` and `knowledge-workflow.md`.
2. Search `principles/`, `preferences/`, `projects/`, `playbooks/`, `skills/`, and `tools/` for an existing record.
3. Prefer updating the existing owner document over creating a duplicate.

## When recording knowledge

- Put generalizable thinking in `principles/`, evidence-backed recurring choices in `preferences/`, project facts in `projects/`, repeatable operations in `playbooks/`, executable workflows in `skills/`, and reusable external tool records/methods in `tools/`.
- Use the narrowest template under `templates/`.
- Keep facts, decisions, commands, and assumptions separate.
- Never commit secrets, tokens, private keys, or production data.
- Update indexes when adding a record.
- Mark uncertain content as `draft` and add a verification task.

## When installing project tools

- Use `$install-project-tools` only after an explicit user invocation and only for a concrete record already present under `tools/`.
- Return unsupported when no concrete record matches. Do not discover or install an undocumented alternative during an installation request.
- Re-check the record's official sources and commands in the same task. Stop when the record is stale or incomplete.
- Keep secrets and machine-specific paths out of reusable catalog records.
- When the tool installation contract changes, update `skills/install-project-tools/` in the same change.

## When extracting project experience

- Use `$extract-project-experience` only after an explicit user invocation.
- Treat the installed Matt Pocock `ask-matt` document as the routing source. Install Matt Pocock Skills from its existing tool record and complete its project setup when missing.
- Require human review of the organized experience draft before choosing whether to keep it local, prepare an Issue, or prepare a PR.
- Require separate explicit authorization immediately before publishing an Issue or PR.

## When adding automation

- Use cross-platform Node.js 18+ for repository scripts. Do not add platform-specific PowerShell, Bash, or batch entrypoints unless they are thin optional wrappers around the Node CLI.
- Keep scripts deterministic and idempotent where possible.
- Make credentials environment-based.
- Include a dry-run or validation mode for destructive or production-facing actions.
- Document required external tools in the relevant runbook.

## Plugin boundary

- Keep `plugins/llm-wiki` limited to the two explicit skills `install-project-tools` and `extract-project-experience`; knowledge, playbooks, templates, and scripts remain resources rather than skills.
- Keep every bundled skill's `policy.allow_implicit_invocation` set to `false`.
- Use `node scripts/llm-wiki.mjs plugin sync` after changing root skills or bundled knowledge, then validate exact parity.
- Fetch current GitHub `main` knowledge by default at invocation time; use plugin-bundled knowledge only as an explicit offline fallback.
- Do not create an Issue or PR unless the user explicitly requests that external publication and reviews the proposed content.
