---
name: deploy-existing-project
description: Reconstruct, document, and verify the deployment of an existing software project using repository evidence and this knowledge base's playbooks. Use when deploying an inherited or old project, migrating it to a VPS, recovering an undocumented service, adding rollback steps, or replacing manual deployment with a repeatable procedure.
---

# Deploy Existing Project

Treat the repository and running system as evidence. Do not infer production behavior from one README or old command.

## Workflow

1. Inventory runtime versions, build commands, entry points, dependencies, ports, storage, migrations, scheduled jobs, external services, and required environment variable names.
2. Search commit history and project records for prior deployment decisions and failures.
3. Map stateful components and identify what cannot be rolled back with application code.
4. Read `../../playbooks/deployment.md`; read `../../playbooks/vps-bootstrap.md` when the target is a VPS.
5. Create a project deployment record from `../../templates/deployment-record.md`.
6. Build or identify an immutable release artifact. Validate it in the closest safe environment before production.
7. Define health checks, smoke tests, a critical write-path check, monitoring signals, backup prerequisites, and rollback commands.
8. Perform deployment only within the user's authorized environment and stop when a missing credential, irreversible migration, or unknown data owner makes the action unsafe.
9. Capture discrepancies and lessons in the project folder; promote verified reusable procedures to `../../playbooks/`.

## Evidence Standard

- Cite the file or command that establishes each runtime assumption.
- Mark inferred values as assumptions until tested.
- Never print or store secret values.
- Separate application rollback from data recovery.

## Reference

Read `references/deployment-discovery.md` during inventory.
