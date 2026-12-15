# Inngest Agent Plugins and Skills

> Official plugins and skills that teach Claude Code, Codex, Cursor, Windsurf, and other coding agents how to write, test, and debug Inngest functions with current API knowledge. Pair them with Inngest MCP so your agent can also run and inspect functions.

- Documentation: https://www.inngest.com/docs/ai-dev-tools/agent-skills
- Skills source: https://github.com/inngest/inngest-skills
- Inngest MCP: https://www.inngest.com/docs/ai-dev-tools/mcp
- Full Inngest docs (LLM-friendly): https://www.inngest.com/llms.txt

## What to install

| AI tool | Recommended install | What it includes |
| --- | --- | --- |
| Claude Code | Inngest Claude Code plugin | Coding skills, Cloud MCP with OAuth, and commands for connection recovery, run debugging, and codebase audits |
| Codex | Plugin coming soon | Portable skills and standalone Inngest MCP are available today |
| Cursor, Windsurf, and other agents | Portable `inngest-skills` | The core skill content in a portable format |

## Claude Code plugin

Install the published plugin from Anthropic's directory:

```bash
claude plugin install inngest@anthropic-plugin-directory
```

Or, inside Claude Code:

```
/plugin install inngest@anthropic-plugin-directory
```

Start a new Claude Code session, run `/mcp`, and select `plugin:inngest:inngest-cloud` to sign in with OAuth. The plugin already includes Cloud MCP, so don't add a second manual Cloud connection.

## Codex

The Inngest Codex plugin is in review. Until it's published, use the portable skills below with standalone Inngest MCP: https://www.inngest.com/docs/ai-dev-tools/mcp

## Portable skills

For agents that support skills:

```bash
npx skills add inngest/inngest-skills
```

For Cursor, add a project rule, such as `.cursor/rules/inngest.mdc`:

```
Load the Inngest skills from https://github.com/inngest/inngest-skills for building with Inngest's durable execution platform.
```

For other agents, reference https://github.com/inngest/inngest-skills directly or clone it to your agent's skills directory. Each skill is self-contained in its `SKILL.md` file.

## Core skills

| Skill | Description |
| --- | --- |
| inngest-setup | Set up Inngest in a TypeScript project |
| inngest-events | Design and send Inngest events |
| inngest-durable-functions | Create and configure durable functions |
| inngest-steps | Use step methods to build durable workflows |
| inngest-flow-control | Configure concurrency, throttling, rate limiting, debounce, priority, and batching |
| inngest-middleware | Create middleware for cross-cutting concerns |
| inngest-realtime | Stream workflow updates to users |

## Additional skills

Included in the Claude Code plugin:

| Skill | Description |
| --- | --- |
| inngest-brownfield-audit | Audit an existing codebase before changing it |
| inngest-agents | Build durable AI agents with Inngest and AgentKit |
| inngest-v3-v4-migration | Upgrade TypeScript SDK v3 projects to v4 |
| inngest-cloud | Inspect and operate Inngest Cloud through OAuth MCP |
| inngest-cli | Run the CLI and local Dev Server |
| inngest-api-cli | Operate Inngest through the API CLI |
| inngest-api | Use the REST API v2 directly |

## Inngest MCP

- Inngest Cloud: `https://api.inngest.com/mcp` (OAuth recommended, or an API key)
- Local Dev Server: `http://127.0.0.1:8288/mcp` (no credentials)

Setup for Claude Code, Codex, Cursor, and other clients: https://www.inngest.com/docs/ai-dev-tools/mcp

## Language support

These plugins and skills focus on TypeScript. Core concepts apply across all Inngest SDKs. For Python or Go, see https://www.inngest.com/docs and https://www.inngest.com/llms.txt.
