# Matt Pocock Skills

Status: active  
Checked: 2026-08-13  
Typical scope: project skills, not MCP

Aliases: Matt Pocock Skills, mattpocock/skills, Matt engineering skills

## Classification

`mattpocock/skills` is a repository of agent skills, not an MCP server. It is installed with the `skills` CLI into project-local agent skill directories. It must not be added to `.codex/config.toml`.

The llm-wiki `$extract-project-experience` workflow uses this collection as a prerequisite. It requires `ask-matt` for routing and `setup-matt-pocock-skills` for repository initialization before experience extraction.

## Authoritative sources

- Repository and usage: https://github.com/mattpocock/skills
- Skills installer page: https://skills.sh/mattpocock/skills

## Installation

The upstream Codex instructions use:

```text
npx skills@latest add mattpocock/skills
```

For a non-interactive project installation of all skills, use:

```text
npx skills@latest add mattpocock/skills --agent codex --skill '*' --copy -y
```

Decide whether copied project skill files and `skills-lock.json` belong in version control. For llm-wiki-style local installations, ignore them. The installation must include `setup-matt-pocock-skills`; run that setup skill once per target repository before relying on the engineering workflows.

## Update

Update project-scoped skills with:

```text
npx skills@latest update --project -y
```

Review upstream changes before update when the skills influence issue tracking, Git operations, hooks, or external publication. Restart the agent or start a new task after installation/update so the new skill inventory is loaded.

## Verification

1. Run `npx skills@latest list --json` in the project.
2. Confirm the installed entries report `mattpocock/skills` as their source.
3. Confirm `setup-matt-pocock-skills` is present.
4. Confirm ignored generated files do not appear in `git status`.

## Removal and rollback

Use the current `skills remove` command for project scope, or delete only entries tracked by the skills lock file after reviewing them. Restore a previous ignored installation from its lock/source revision when a new skill version causes regressions.

## Update history

- 2026-08-13 - Classified as a skill collection and reviewed the current project-local install/update flow.
