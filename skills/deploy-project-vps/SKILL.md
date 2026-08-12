---
name: deploy-project-vps
description: Inspect and deploy the current software project to an explicitly authorized VPS with current llm-wiki deployment guidance, least-privilege host setup, health checks, rollback, and a project deployment record. Use only when the user explicitly asks to deploy or update a project on a VPS or invokes `$deploy-project-vps`; plugin installation alone must never connect to or modify a server.
---

# Deploy Project To VPS

Do not connect to a host until the target, authorization, desired release, and deployment scope are explicit.

## Workflow

1. Locate `.agents/llm-wiki/llm-wiki.mjs` in the target project, otherwise use the plugin's `../../scripts/llm-wiki.mjs`. Run `node <cli> sync --json`; use offline cache only when explicitly requested. Read current `playbooks/vps-bootstrap.md`, `playbooks/deployment.md`, relevant `principles/`, and the deployment record template from the returned repository.
2. Inspect the project runtime, build, entry point, ports, stateful services, migrations, jobs, persistent files, environment variable names, health checks, and existing deployment automation.
3. Inspect the authorized VPS read-only: OS, architecture, users, SSH policy, firewall, listening ports, disk/memory, runtime, supervisor, proxy, certificates, backups, and existing services.
4. Produce a deployment plan with release artifact, host changes, secret delivery, data migration, downtime, health checks, smoke tests, monitoring, backup, rollback, and recovery.
5. Confirm immediately before the first remote write when the user's request did not already authorize that exact host and plan.
6. Apply the smallest reversible change. Never print secret values. Stop on an unknown data owner, destructive migration without recovery, or conflicting service ownership.
7. Verify process health, public contract, critical write path, reboot behavior when relevant, logs, monitoring, and rollback readiness.
8. Create or update the target project's deployment record. Capture reusable, redacted lessons with `$contribute-project-knowledge` only when explicitly requested.

## Guardrails

- Do not run automatically at session or plugin startup.
- Do not assume a provider, Linux distribution, container runtime, proxy, or process supervisor.
- Do not disable password login before a second key-authenticated session succeeds.
- Separate application rollback from database recovery.
- Prefer immutable artifacts and project-specific secrets outside Git.

## Reference

Read `references/vps-deployment-checklist.md` before the first remote write and before reporting success.
