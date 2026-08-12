# Skills

Skills are local, reusable workflows for the coding agent. Each skill has a required `SKILL.md` with frontmatter and concise instructions; detailed material belongs in its `references/` folder.

- [capture-project-knowledge](capture-project-knowledge/SKILL.md): put project work into the right durable layer.
- [bootstrap-project](bootstrap-project/SKILL.md): turn a project idea into a small, deployable first slice.
- [manage-project-tools](manage-project-tools/SKILL.md): classify, find, install, update, audit, and document project-development tools.
- [manage-project-skills](manage-project-skills/SKILL.md): fetch and install/update current skills in an explicit target project.
- [deploy-project-vps](deploy-project-vps/SKILL.md): deploy an inspected project to an authorized VPS with rollback.
- [contribute-project-knowledge](contribute-project-knowledge/SKILL.md): prepare reviewed llm-wiki Issues or PRs from verified project lessons.
- [apply-project-preferences](apply-project-preferences/SKILL.md): make evidence-backed choices using current project constraints and accumulated preferences.

Install project-local skills with `node scripts/llm-wiki.mjs skill install <name> --project <path>`. The CLI fetches latest `main` by default.
