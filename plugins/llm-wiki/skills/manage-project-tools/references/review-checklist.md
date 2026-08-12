# Project Tool Review Checklist

- The capability gap is concrete and cannot be met more simply.
- The dependency is classified as MCP, skill collection, plugin, framework, CLI, library, or other helper.
- Current official host/upstream documentation, source ownership, releases, license, and security guidance were checked.
- Runtime, authentication, supported host/client, operating system, data access, permissions, and failure mode are understood.
- MCP-specific configuration was used only for an actual MCP and current Codex MCP documentation was checked.
- No secret value was written to a tracked file or durable command history.
- Existing configuration and unrelated settings were preserved.
- Effective project-scoped configuration and generated state were re-read after installation.
- Caches, indexes, downloaded skills, local configuration, and lock files follow the project's versioning/ignore decision.
- Initialization and a representative smoke test succeeded.
- Write approval was tested when relevant.
- Update, removal, and rollback are documented.
- The project tool record includes classification, sources, selected version/revision, scope, trust boundary, date checked, and verification evidence.
- If `tools/` guidance changed, the skill still matches the workflow and schema.
