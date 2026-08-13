# Tools, Frameworks, And Plugins

This directory is the reusable catalog for project-development capabilities. It covers MCP servers, skill collections, plugins, frameworks, CLIs, libraries, and other helpers that are useful across projects.

Each concrete record must point to current authoritative sources and explain installation, update, verification, trust boundaries, generated state, and removal. Treat version numbers and commands as checked facts with dates, not permanent recommendations.

## Categories

- [MCP servers](mcp/README.md): capabilities connected through MCP.
- [Skill collections](skills/README.md): installable agent workflows and skill repositories.
- [Plugins](plugins/README.md): packaged agent extensions and marketplaces.
- [Frameworks](frameworks/README.md): development frameworks, CLIs, libraries, and supporting tools.

Use `$install-project-tools` with the exact tool name to install or update an item already documented in this catalog. If no concrete record matches, the skill returns unsupported instead of improvising an installation. Record project-specific scope, configuration, and verification under `projects/<project>/tools/` when a project adopts an item.
