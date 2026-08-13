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
4. Keep stable procedures as knowledge or scripts by default. Add a skill only when it is one of the plugin's explicit user entry points.
5. Promote a recurring choice into `preferences/` only after multiple projects or strong evidence support it.
6. When a cataloged external capability is needed, explicitly invoke `$install-project-tools` with its name. It installs only from a concrete matching `tools/` record and returns unsupported when none exists.
7. Link the source project and the promoted record in both directions.

Use `$extract-project-experience` to organize evidence with the installed Matt Pocock flows. Review the draft before separately choosing whether to keep it local, prepare an Issue, or prepare a PR. Ordinary project work must not publish automatically. Online latest `main` is the default source; cached or plugin-bundled material is an explicit offline fallback only.

Do not promote a one-off opinion too early. A project note can remain a project note until a second use or explicit review confirms it is general.

## Review states

- `raw`: captured but not checked.
- `draft`: structured and awaiting verification.
- `active`: verified and reusable within its stated scope.
- `superseded`: kept for history and linked to its replacement.
- `retired`: no longer applicable.

## Safety

Never commit credentials, private hostnames, personal data, production logs, or unredacted incident evidence. Use placeholders and environment variable names.
