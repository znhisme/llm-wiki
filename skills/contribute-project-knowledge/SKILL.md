---
name: contribute-project-knowledge
description: Extract reusable, verified lessons from the current project's code, documentation, decisions, deployments, incidents, and Git history, then prepare or submit an llm-wiki GitHub Issue or pull request that adds or updates Markdown knowledge. Use only when the user explicitly asks to contribute, summarize, or upstream project knowledge through an Issue or PR; never publish automatically after ordinary project work.
---

# Contribute Project Knowledge

Convert evidence into a small reviewable knowledge contribution. Prefer a GitHub Issue for a raw proposal or unresolved claim, and a pull request for verified Markdown ready to merge.

## Workflow

1. Inspect the current project's code, docs, tests, deployment files, relevant Git history, and existing project records. Never include secrets, private hosts, customer data, or unredacted logs.
2. Locate `.agents/llm-wiki/llm-wiki.mjs` in the target project, otherwise use the plugin's `../../scripts/llm-wiki.mjs`. Run `node <cli> sync --json` and search the returned current `principles/`, `playbooks/`, `preferences/`, `tools/`, and existing project knowledge before drafting.
3. Separate:
   - project fact -> keep in the source project;
   - reusable reasoning -> `principles/`;
   - verified procedure -> `playbooks/`;
   - recurring evidence-backed preference -> `preferences/`;
   - reusable tool method or record -> `tools/` and update `$manage-project-tools` references;
   - repeatable agent workflow -> `skills/` and validate it.
4. Write the smallest contribution that states context, evidence, scope, verification, limitations, and revisit trigger. Link the source project only when it is public and safe.
5. Choose delivery: use an Issue when evidence is incomplete or discussion is needed; use a PR when the Markdown is verified and the user wants a concrete repository change.
6. Show the proposed title, body or diff, affected paths, and any redactions. Obtain confirmation immediately before creating the external Issue, branch, fork, or PR unless the current request explicitly authorized that exact publication.
7. Use the GitHub CLI or API to create the Issue/PR, then return its URL and record remaining verification gaps.

## PR Quality

- Start from the latest upstream `main`.
- Keep one knowledge theme per PR.
- Update indexes, mirrored skill references, and validation rules in the same change when required.
- Run the repository validator and report the exact source evidence.

## Reference

Read `references/contribution-checklist.md` before publishing.
