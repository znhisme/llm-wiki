---
name: bootstrap-project
description: Initialize a new software project using the latest llm-wiki principles, project template, playbooks, preferences, and explicitly selected skills. Use only when the user explicitly asks to bootstrap a project or invokes `$bootstrap-project`; plugin installation alone must never create or modify a project.
---

# Bootstrap Project

Start with the smallest structure that makes the project understandable, testable, and deployable.

## Workflow

1. Locate `.agents/llm-wiki/llm-wiki.mjs` in the target project, otherwise use the plugin's `../../scripts/llm-wiki.mjs`. Run `node <cli> sync --json` unless offline mode is explicit. Use the returned repository path and commit for all knowledge reads.
2. Read the target repository before choosing a stack or architecture.
3. Read the current `playbooks/project-init.md`, `principles/architecture-decisions.md`, `preferences/`, and relevant principles from the synchronized repository.
4. Create a project brief from the current `templates/project-brief.md`. Define outcome, non-goals, constraints, and one end-to-end vertical slice.
5. Name the initial domain and data ownership boundaries. Record important choices in a project `decisions/` folder using the current decision template.
6. Select only the skills required for the first slice via `$manage-project-skills`. If an external capability is missing, invoke `$manage-project-tools`; classify it before installing and re-check its current source.
7. Create one reproducible local command, one smoke test, and a deployment/rollback outline.
8. Record project-specific facts under the project's own repository and link reusable principles rather than copying them.

## Completion Criteria

- Another developer can state the project outcome and non-goals.
- The first vertical slice crosses the real interface, domain, and persistence path.
- Important decisions have context and revisit triggers.
- Local startup and smoke testing are reproducible.
- Deployment inputs use environment variable names rather than committed values.

## Reference

Read `references/bootstrap-checklist.md` before finalizing the project setup.
