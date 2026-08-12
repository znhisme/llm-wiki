---
name: bootstrap-project
description: Initialize a new software project using this repository's reusable principles, project template, playbooks, skills, and MCP profiles. Use when creating a repository, turning an idea into a first vertical slice, selecting initial architecture boundaries, or preparing a new project for development and deployment.
---

# Bootstrap Project

Start with the smallest structure that makes the project understandable, testable, and deployable.

## Workflow

1. Read the target repository before choosing a stack or architecture.
2. Read `../../playbooks/project-init.md`, `../../principles/architecture-decisions.md`, and any relevant topic under `../../principles/`.
3. Create a project brief from `../../templates/project-brief.md`. Define outcome, non-goals, constraints, and one end-to-end vertical slice.
4. Name the initial domain and data ownership boundaries. Record important choices in a project `decisions/` folder using `../../templates/decision.md`.
5. Select only the skills and MCP profile required for the first slice. Do not install an extended toolset preemptively.
6. Create one reproducible local command, one smoke test, and a deployment/rollback outline.
7. Record project-specific facts under `../../projects/<project-name>/` and link reusable principles rather than copying them.

## Completion Criteria

- Another developer can state the project outcome and non-goals.
- The first vertical slice crosses the real interface, domain, and persistence path.
- Important decisions have context and revisit triggers.
- Local startup and smoke testing are reproducible.
- Deployment inputs use environment variable names rather than committed values.

## Reference

Read `references/bootstrap-checklist.md` before finalizing the project setup.
