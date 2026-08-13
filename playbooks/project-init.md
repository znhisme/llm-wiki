# Start A New Project

Status: active

1. Copy `templates/project-brief.md` into `projects/<project-name>/README.md`.
2. Write the user outcome, non-goals, constraints, and first vertical slice.
3. Record architecture reasoning in the project folder and link general principles.
4. Choose the smallest deployment target and create a deployment record.
5. Install only required capabilities. When the first slice needs a cataloged external tool, explicitly invoke `$install-project-tools` with its name; handle uncataloged tools outside the installer workflow.
6. Add a smoke test and rollback path before calling the project deployable.

Done means another person can understand the project boundary, run the first slice, and recover the deployment without private context.
