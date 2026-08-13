# Tool Catalog Instructions

Keep every concrete record executable by `$install-project-tools`. Editing the catalog is repository maintenance; installing from it requires an explicit `$install-project-tools` invocation.

- Classify each item as MCP, skill collection, plugin, framework, CLI, library, or other helper before documenting it.
- Check current authoritative documentation and releases in the same task. Include the checked date and source URLs.
- Keep secrets and machine-specific values out of catalog records. Use placeholders and environment variable names.
- Include install, update, verification, trust boundary, generated-state/ignore, and removal guidance for every concrete item.
- Put project-specific configuration and evidence under `projects/<project>/tools/`; keep reusable instructions here.
- When the installation contract or record schema changes, update `../skills/install-project-tools/` and its checklist in the same change.
