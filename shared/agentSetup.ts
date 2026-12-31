/**
 * Single source for the coding-agent setup facts the site repeats:
 * MCP endpoints, install commands and the docs pages that explain them.
 *
 * llms.txt, llm-context.md, the docs agent line and the quickstart read
 * from here, so a changed command is edited once. Keep every value in step
 * with the AI dev tools docs (pages/docs/ai-dev-tools/*). Don't add tool
 * counts: the live tool list in the MCP client is the source of truth.
 */

export const AGENT_SETUP = {
  cloudMcpUrl: "https://api.inngest.com/mcp",
  devServerMcpUrl: "http://127.0.0.1:8288/mcp",
  devServerCommand: "npx --ignore-scripts=false inngest-cli@latest dev",
  claudePluginInstall: "claude plugin install inngest@anthropic-plugin-directory",
  claudeDevMcpAdd:
    "claude mcp add --transport http inngest-dev http://127.0.0.1:8288/mcp",
  skillsInstall: "npx skills add inngest/inngest-skills -y",
  openApiSpecUrl: "https://api-docs.inngest.com/api-specs/v2.json",
} as const;

export const AGENT_DOCS = {
  hub: "/docs/ai-dev-tools",
  mcp: "/docs/ai-dev-tools/mcp",
  skills: "/docs/ai-dev-tools/agent-skills",
} as const;

/** Attribution tag on the docs agent line's links. */
export const DOCS_AGENT_CTA_REF = "docs-agent-cta";

/**
 * The "Connect a coding agent" facts as a Markdown list, for llms.txt and
 * llm-context.md. `docsUrl` turns a /docs path into the URL each file links
 * to (llms.txt links the Markdown mirror).
 */
export function agentConnectMarkdown(docsUrl: (path: string) => string): string {
  const s = AGENT_SETUP;
  return [
    `- [Inngest Cloud MCP](${docsUrl(AGENT_DOCS.mcp)}): \`${s.cloudMcpUrl}\` (OAuth or an API key)`,
    `- [Local Dev Server MCP](${docsUrl(`${AGENT_DOCS.mcp}#connect-to-the-dev-server`)}): \`${s.devServerMcpUrl}\` (no credentials). Start the Dev Server with \`${s.devServerCommand}\``,
    `- [Claude Code plugin](${docsUrl(`${AGENT_DOCS.skills}#claude-code-plugin`)}): \`${s.claudePluginInstall}\` (skills and Cloud MCP)`,
    `- [Skills for Cursor, Windsurf and other agents](${docsUrl(`${AGENT_DOCS.skills}#portable-skills`)}): \`${s.skillsInstall}\``,
    `- [REST API v2 OpenAPI spec](${s.openApiSpecUrl})`,
  ].join("\n");
}

/** The docs agent line (shared/Docs/AgentCta.tsx) for the Markdown mirror. `docsUrl` maps a /docs path. */
export function docsAgentCtaMarkdown(docsUrl: (path: string) => string): string {
  const ref = `?ref=${DOCS_AGENT_CTA_REF}`;
  return `**Using a coding agent?** Install the Inngest [plugin or skills](${docsUrl(
    AGENT_DOCS.skills
  )}${ref}), or connect [Inngest MCP](${docsUrl(
    AGENT_DOCS.mcp
  )}${ref}), so your agent can write, run, and debug Inngest functions.`;
}
