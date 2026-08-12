---
name: capture-project-knowledge
description: Capture project development, architecture, deployment, operations, and delivery knowledge into local Markdown records without publishing externally. Use only when the user explicitly asks to record knowledge or invokes `$capture-project-knowledge`; use `$contribute-project-knowledge` instead for an llm-wiki Issue or PR.
---

# Capture Project Knowledge

Use this skill to turn project work into a durable, searchable record that can be reused by a future project or agent.

## Workflow

1. Locate `.agents/llm-wiki/llm-wiki.mjs` in the target project, otherwise use the plugin's `../../scripts/llm-wiki.mjs`. Run `node <cli> sync --json` unless offline use is explicit, then search the returned repository for an existing owner record.
2. Identify the knowledge type before writing:
   - project intent, scope, and constraints -> `templates/project-brief.md`, then `projects/<project-name>/`
   - a generalizable technical choice -> `principles/`; a project-specific choice -> `projects/<project-name>/decisions/`
   - a repeatable implementation or integration -> `principles/` or a project lessons file until promoted
   - deployment, VPS, monitoring, rollback, or recovery -> `playbooks/`
   - a failure and its prevention -> `projects/<project-name>/incidents/`
   - an agent-executable workflow -> `skills/`; reusable external tool record -> `tools/<category>/`; a concrete project adoption -> the target project record via `$manage-project-tools`
   - project-specific facts -> `projects/<project-name>/`
3. Reuse an existing document when the topic already has an owner.
4. Write the smallest complete record. State context, decision or procedure, assumptions, verification, and next action. Do not copy transient chat or secrets.
5. Link the new record from the nearest index.
6. Update `knowledge-map.yml` only when adding a new topic, project, tool, or relationship.
7. Verify commands, paths, and environment variables. Mark unverified claims as `TODO` or `Assumption`.

## Decision Rules

- Prefer a short decision record over a long narrative.
- Keep provider-specific instructions in a playbook and reusable reasoning in `principles/`.
- Put credentials, private hostnames, personal data, and production logs in ignored local files, never in this repository.
- Record the chosen option and rejected alternatives when the decision may be revisited.
- Add an explicit validation step to every operational procedure.

## References

- Taxonomy and lifecycle: `references/knowledge-taxonomy.md`
- Record quality checklist: `references/record-quality.md`
- Repository workflow: `../../knowledge-workflow.md`
