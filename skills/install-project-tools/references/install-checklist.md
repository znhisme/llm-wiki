# Tool Installation Checklist

- The user explicitly invoked `$install-project-tools` and named the desired tool.
- A concrete record exists under `tools/`; a category placeholder or generic method alone is not a match.
- The record's authoritative sources and current commands were checked in this task.
- Target scope, owned files, permissions, authentication, data access, generated state, and removal are understood.
- Existing project configuration and unrelated files are preserved.
- Secret values stay outside tracked files and durable command history.
- Installation follows the record instead of an improvised alternative.
- Effective configuration, version/revision, representative capability, approvals, ignore behavior, and rollback were verified.
