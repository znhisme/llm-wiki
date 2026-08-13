# Distribution Architecture

Status: active

## Decision

Distribute llm-wiki as a skill-only Codex plugin plus a cross-platform Node.js CLI. Do not bundle an MCP server, connector, application mapping, lifecycle hook, or startup task in the current version.

## Why

- Two skills express the only plugin entry points: catalog installation and reviewed experience extraction.
- The CLI can fetch the latest public Git repository, install project-local skills, and record the source commit without a resident process.
- GitHub already supplies versioned distribution and Issue/PR collaboration.
- A bundled MCP would add process startup, authentication, approval, data-transfer, and maintenance boundaries without providing a necessary capability today.
- Hooks would load or mutate context at lifecycle events, conflicting with the requirement that llm-wiki runs only after explicit user action.

## Runtime behavior

- Plugin installation makes skill metadata available; it performs no project writes and starts no service.
- Every skill has `allow_implicit_invocation: false`.
- Marketplace authentication is `ON_USE`, but the current skill-only plugin has no authenticated connector or MCP dependency.
- An invoked workflow synchronizes the latest `main` knowledge by default and reports the commit used.
- The plugin publishes exactly `install-project-tools` and `extract-project-experience`; deployment, architecture, domain, and project procedures remain resources.
- Cataloged tool installation occurs only through an explicit `$install-project-tools` request and is scoped to the target project where possible.
- Experience extraction uses installed Matt Pocock flows as method references and requires review before a separately authorized Issue or PR action.

## Revisit trigger

Consider an optional MCP only when a proven use case requires shared remote semantic retrieval, a dedicated write API, organization-wide access controls, or a non-Git client that cannot run the CLI. Keep it separately enableable and authenticated on first use; do not make it a prerequisite for the skill-only plugin.
