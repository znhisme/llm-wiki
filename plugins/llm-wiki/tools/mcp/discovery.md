# Discover And Select An MCP

Status: active

## Start from a capability gap

State the project operation that local code, documentation, or an existing tool cannot satisfy. Do not start from a directory of popular MCP servers.

Examples of capability descriptions:

- search the current documentation for a dependency;
- read production error context without copying it into chat;
- inspect a design source used by the project;
- manage repository workflows that Git alone cannot cover.

## Research current options

1. Check the product or provider's current official documentation first.
2. Check the MCP implementation's source repository, release history, ownership, license, and maintenance activity.
3. Confirm the supported transport, authentication flow, runtime, operating systems, and client compatibility.
4. Confirm the exact installation syntax from the current source. Do not reuse a command from memory or this repository.
5. Compare at least the existing project tools and the strongest current candidate. Avoid adding an MCP when a local CLI or API already provides the needed capability safely.

## Evaluate risk

- What data can the server read or transmit?
- Which tools can write, delete, publish, deploy, or change permissions?
- Where does the process run and where do credentials go?
- Can tools be allow-listed or require approval?
- What happens when the server is unavailable or compromised?
- Is the server required for development, or optional convenience?

Record the source URLs and the date checked in the target project's MCP record. Do not maintain a global list of recommended servers here.
