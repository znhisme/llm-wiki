---
name: manage-project-skills
description: Install, update, inspect, or remove llm-wiki skills in the current software project's `.agents/skills` directory using the latest published llm-wiki main branch. Use only when the user explicitly asks to manage project-local skills or invokes `$manage-project-skills`; do not install skills globally or modify a project merely because the plugin is enabled.
---

# Manage Project Skills

Manage skills only in the explicitly named project. Default to the current repository when the user does not supply another path.

## Workflow

1. Locate the cross-platform CLI:
   - project installation: `.agents/llm-wiki/llm-wiki.mjs`
   - bundled plugin: `../../scripts/llm-wiki.mjs`
2. Verify Node.js 18+ and Git are available. Run `node <cli> sync --json` unless the user explicitly requests offline cached content. Use the returned repository and commit as the current source of truth. Online GitHub `main` wins over cached or plugin-bundled content.
3. Run `node <cli> skill list` to inspect current published skills.
4. Inspect the target project's code, documentation, runtime, deployment target, and existing `.agents/skills` before recommending a skill.
5. Explain which skill covers the concrete need and what files will be written.
6. After the user's explicit install/update request, run `node <cli> skill install <name> --project <path>` or `node <cli> skill update <name> --project <path>`. Both commands fetch latest `main` by default and write only under `<path>/.agents/`.
7. For an explicit removal request, run `node <cli> skill remove <name> --project <path>` after showing the exact directory.
8. Verify the installed or removed skill, source state in `.agents/llm-wiki.json`, and unrelated project files.

## Guardrails

- Do not install every skill by default.
- Do not write to a user-global skill directory unless the user explicitly requests global scope.
- Do not copy a stale skill from plugin assets when online sync is available.
- Preserve unrelated `.agents/` content and existing project configuration.
- Treat removal as a separate explicit request; show the exact target first.

## Reference

Read `references/selection-checklist.md` before recommending or changing project skills.
