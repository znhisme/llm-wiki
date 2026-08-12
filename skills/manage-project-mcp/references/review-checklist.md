# MCP Review Checklist

- The capability gap is concrete and cannot be met more simply.
- Current Codex MCP documentation was checked.
- Current upstream documentation, source ownership, releases, and license were checked.
- Transport, runtime, authentication, supported client, and operating system are compatible.
- Data access, write tools, approval policy, and failure mode are understood.
- No secret value was written to a tracked file or durable command history.
- Existing TOML and unrelated settings were preserved.
- Initialization and a read-only smoke test succeeded.
- Write approval was tested when relevant.
- Removal or rollback is documented.
- The project MCP record includes source URLs and the date checked.
- If `mcp/` guidance changed, the skill still matches the workflow and schema.
