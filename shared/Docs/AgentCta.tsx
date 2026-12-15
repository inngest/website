import { a as DocsLink } from "./mdx";
import { AGENT_DOCS, DOCS_AGENT_CTA_REF } from "shared/agentSetup";

const link = (path: string) => `${path}?ref=${DOCS_AGENT_CTA_REF}`;

/** Docs pages the line is not shown on: the AI dev tools pages it links to. */
export function showDocsAgentCta(docsPath: string): boolean {
  return !docsPath.startsWith("/ai-dev-tools");
}

/**
 * One line at the end of every docs page pointing coding-agent users to the
 * plugin, skills and MCP setup. The Markdown mirror carries the same line
 * (docsAgentCtaMarkdown in shared/agentSetup), so agents reading /docs-markdown see it too.
 */
export function DocsAgentCta() {
  return (
    <p className="mt-10 border-t border-slate-900/5 pt-6 text-sm text-subtle dark:border-white/5">
      <strong className="text-basis">Using a coding agent?</strong> Install the
      Inngest{" "}
      <DocsLink href={link(AGENT_DOCS.skills)}>plugin or skills</DocsLink>, or
      connect <DocsLink href={link(AGENT_DOCS.mcp)}>Inngest MCP</DocsLink>,
      so your agent can write, run, and debug Inngest functions.
    </p>
  );
}
