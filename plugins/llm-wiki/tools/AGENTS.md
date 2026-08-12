# Tool Catalog Instructions

Use `$manage-project-tools` for every task that creates, edits, reviews, installs, updates, or removes an item in this directory.

- Classify each item as MCP, skill collection, plugin, framework, CLI, library, or other helper before documenting it.
- Check current authoritative documentation and releases in the same task. Include the checked date and source URLs.
- Keep secrets and machine-specific values out of catalog records. Use placeholders and environment variable names.
- Include install, update, verification, trust boundary, generated-state/ignore, and removal guidance for every concrete item.
- Put project-specific configuration and evidence under `projects/<project>/tools/`; keep reusable instructions here.
- When the workflow or record schema changes, update `../skills/manage-project-tools/` and its review checklist in the same change.
