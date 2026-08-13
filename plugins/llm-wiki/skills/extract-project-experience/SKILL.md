---
name: extract-project-experience
description: Extract reusable development, architecture, deployment, domain, and operational experience from the current project using its code and Matt Pocock's documented engineering flows, then prepare a human-reviewed llm-wiki contribution. Use only when the user invokes `$extract-project-experience`; never publish an Issue or PR without a separate explicit choice after reviewing the organized draft.
---

# Extract Project Experience

Produce evidence-backed candidate knowledge, not an automatic repository dump.

## Preconditions

1. Inspect `.agents/skills/` in the target project for `ask-matt`, `setup-matt-pocock-skills`, and the flows it routes to.
2. If Matt Pocock Skills are missing, read the existing `tools/skills/mattpocock-skills.md` record, re-check its sources, and install the collection project-locally as an authorized prerequisite of this explicitly invoked extraction workflow. Tell the user that the new skills become directly callable in a new task.
3. Inspect whether `docs/agents/issue-tracker.md`, `docs/agents/domain.md`, and the repository's `Agent skills` instructions show that setup has completed. If setup is incomplete, follow the installed `setup-matt-pocock-skills/SKILL.md`: explore, present its choices, obtain the required user decisions, and initialize the project before extraction.
4. Read the installed `ask-matt/SKILL.md` in full. Use it as the routing source of truth; do not copy a remembered flow.

## Extraction Workflow

1. Define the extraction scope with the user: time range, feature, incident, deployment, architectural change, or whole-project review.
2. Use `ask-matt` to select the relevant reasoning path. Prefer stateful, repository-backed flows such as `grill-with-docs` when the project has a working directory and decisions need sharpening.
3. Because `ask-matt`, `grill-me`, `wait-what`, and the other Matt skills are user-invoked, read their installed documents for method guidance but do not claim to invoke them silently. Ask the user to call the selected skill when an independent interview or corrective re-pitch is needed, then continue from its recorded output.
4. Inspect primary evidence: code, tests, `CONTEXT.md`, ADRs, specifications, issues, deployment files, incidents, Git history, and existing project documentation. Separate observed fact, decision, command, inference, and unresolved assumption.
5. Compare evidence with the current llm-wiki `principles/`, `preferences/`, `playbooks/`, `projects/`, `templates/`, and `tools/`. Update an existing owner topic instead of creating a duplicate.
6. Use the Matt flow results to challenge vague language and missing reasoning. `grill-with-docs` or `grill-me` sharpens disputed decisions; `wait-what` re-pitches a point that did not land using the project's ubiquitous language. Other routed skills may supply specifications, research, reviews, or domain vocabulary when the evidence calls for them.
7. Write a candidate experience document in the target project. Include context, evidence, reusable lesson, scope limits, verification, rejected alternatives, redactions, and a revisit trigger. Keep private hosts, credentials, customer data, and production evidence out of the draft.
8. Present the organized draft, proposed llm-wiki destination, source evidence, uncertain claims, and redactions. Require the user to review and explicitly approve or edit it.

If the collection was installed during this task, finish prerequisite setup and the evidence pass, then provide the exact Matt skill invocation that should continue the reasoning in a new task. Resume extraction after that output exists; do not pretend newly installed user-invoked skills were available earlier in the same task.

## Contribution Gate

After approval, ask the user to choose one outcome:

- keep the reviewed document only in the source project;
- prepare an llm-wiki Issue for incomplete or debatable knowledge;
- prepare a pull request for verified knowledge ready to merge.

Show the exact Issue body or PR diff before publication. Create the external Issue or PR only after the user explicitly authorizes that exact action. Keep one knowledge theme per contribution and update the llm-wiki index when a PR adds a topic.

Read `references/extraction-checklist.md` before presenting the draft and again before any external contribution.
