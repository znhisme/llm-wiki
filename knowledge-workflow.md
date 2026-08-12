# Knowledge Workflow

The repository separates knowledge by its job and maturity:

| Layer | Meaning | Typical question |
| --- | --- | --- |
| `inbox/` | raw input, reading notes, unresolved observations | What should I understand or verify? |
| `principles/` | distilled thinking that can guide many projects | What is a sound way to design this? |
| `projects/` | facts, decisions, and lessons tied to one project | What happened in this project? |
| `playbooks/` | verified operational procedures | What exact steps should I run? |
| `skills/` | agent-executable workflows and references | How should Codex carry this out? |
| `mcp/` | provider-neutral methods for discovering and managing current external tools | How should I safely find and connect the capability now? |

## Promotion loop

1. Capture raw material in `inbox/` or the active project folder.
2. Extract the reusable idea into `principles/` when it explains a decision or design heuristic.
3. Extract repeatable commands into `playbooks/` when the procedure has been verified.
4. Wrap a stable, agent-facing workflow as a `skills/<name>/SKILL.md`.
5. When an external capability is needed, use `$manage-project-mcp` and the methods under `mcp/` to research and configure a current option in the target project. Do not add a concrete MCP to this repository.
6. Link the source project and the promoted record in both directions.

Do not promote a one-off opinion too early. A project note can remain a project note until a second use or explicit review confirms it is general.

## Review states

- `raw`: captured but not checked.
- `draft`: structured and awaiting verification.
- `active`: verified and reusable within its stated scope.
- `superseded`: kept for history and linked to its replacement.
- `retired`: no longer applicable.

## Safety

Never commit credentials, private hostnames, personal data, production logs, or unredacted incident evidence. Use placeholders and environment variable names.
