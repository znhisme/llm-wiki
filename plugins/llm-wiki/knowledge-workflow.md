# Knowledge Workflow

The repository separates knowledge by its job and maturity:

| Layer | Meaning | Typical question |
| --- | --- | --- |
| `inbox/` | raw input, reading notes, unresolved observations | What should I understand or verify? |
| `principles/` | distilled thinking that can guide many projects | What is a sound way to design this? |
| `projects/` | facts, decisions, and lessons tied to one project | What happened in this project? |
| `playbooks/` | verified operational procedures | What exact steps should I run? |
| `preferences/` | evidence-backed recurring decision tendencies | Which option usually fits, and why? |
| `skills/` | agent-executable workflows and references | How should Codex carry this out? |
| `tools/` | reusable records and methods for MCPs, skill collections, plugins, frameworks, and developer tools | Which current tool fits, and how do I install it safely? |

## Promotion loop

1. Capture raw material in `inbox/` or the active project folder.
2. Extract the reusable idea into `principles/` when it explains a decision or design heuristic.
3. Extract repeatable commands into `playbooks/` when the procedure has been verified.
4. Wrap a stable, agent-facing workflow as a `skills/<name>/SKILL.md`.
5. Promote a recurring choice into `preferences/` only after multiple projects or strong evidence support it.
6. When an external capability is needed, use `$manage-project-tools` and the methods under `tools/` to classify, research, install, and configure a current option in the target project. Record concrete reusable tools under the matching `tools/<category>/`; record project-specific adoption under `projects/<project>/tools/`.
7. Link the source project and the promoted record in both directions.

Use `$contribute-project-knowledge` for external Issue/PR contributions. Ordinary project work and local capture must not publish automatically. Online latest `main` is the default source; cached or plugin-bundled material is an explicit offline fallback only.

Do not promote a one-off opinion too early. A project note can remain a project note until a second use or explicit review confirms it is general.

## Review states

- `raw`: captured but not checked.
- `draft`: structured and awaiting verification.
- `active`: verified and reusable within its stated scope.
- `superseded`: kept for history and linked to its replacement.
- `retired`: no longer applicable.

## Safety

Never commit credentials, private hostnames, personal data, production logs, or unredacted incident evidence. Use placeholders and environment variable names.
