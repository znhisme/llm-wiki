---
name: apply-project-preferences
description: Compare architecture, domain, tooling, deployment, or operational options using the current project's constraints plus the latest evidence-backed llm-wiki principles, preferences, playbooks, and prior project lessons. Use only when the user explicitly asks for a recommendation, tradeoff analysis, preference-based choice, or invokes `$apply-project-preferences`; never silently override an explicit project decision.
---

# Apply Project Preferences

Use accumulated experience as evidence, not authority.

## Workflow

1. Inspect the target project's current code, documentation, architecture, constraints, deployment model, and existing decisions.
2. Locate `.agents/llm-wiki/llm-wiki.mjs` in the target project, otherwise use the plugin's `../../scripts/llm-wiki.mjs`. Run `node <cli> sync --json` and read relevant current `preferences/`, `principles/`, `playbooks/`, and public project lessons from the returned repository path.
3. State the decision, viable options, hard constraints, unknowns, and what would make an option unacceptable.
4. Use the current `preferences/decision-matrix.md`. Adjust weights openly for the target project before scoring.
5. Distinguish target-project evidence, preferences derived from prior experience, current authoritative external documentation, and unresolved assumptions.
6. Recommend one option only when evidence is sufficient. Otherwise recommend a reversible experiment and the measurement that will decide.
7. Record the reasoning as a project decision when the user asks to implement or preserve it. Do not change global preferences from one project without a separate contribution review.

## Output

Provide the preferred option, decisive constraints, weighted comparison, risks, dissenting evidence, and revisit trigger. Cite the local knowledge paths and current source commit used.

## Reference

Read `references/decision-checklist.md` before finalizing the recommendation.
