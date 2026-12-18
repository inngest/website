import {
  topLevelNav,
  type NavGroup,
  type NavLink,
  type NavSection,
  type NavLinkGroup,
} from "shared/Docs/navigationStructure";
import { llmsPricingSection } from "../pricing-content";
import { agentConnectMarkdown } from "shared/agentSetup";

export const dynamic = "force-static";

export async function GET() {
  // llms.txt format: H2 sections that each hold a list of links. Nav groups
  // become their own H2 ("Documentation: Platform › Durable Execution") rather
  // than unlinked list items, so every list item is a link.
  const sections = topLevelNav
    .flatMap((section) => navSections(section.title, section.sectionLinks))
    .map(({ title, links }) => `## ${title}\n\n${links.join("\n")}`)
    .join("\n\n");

  const overview = `# Inngest

> Inngest is the durable workflow engine for AI applications. It provides step-level retries, event coordination, throttling, concurrency controls, and human-in-the-loop patterns. Write reliable background jobs and multi-step AI pipelines as regular code, with built-in observability and zero infrastructure to manage.

- [Documentation](${process.env.NEXT_PUBLIC_HOST}/docs-markdown/)
- [Full documentation as single file](${process.env.NEXT_PUBLIC_HOST}/llms-full.txt)
- [LLM integration context](${process.env.NEXT_PUBLIC_HOST}/llm-context.md)
- [Blog index](${process.env.NEXT_PUBLIC_HOST}/blog.txt)

${llmsPricingSection()}

Connect a coding agent to Inngest:

${agentConnectMarkdown(markdownUrl)}

${sections}

`;

  return new Response(overview, {
    headers: {
      "Content-Type": "text/plain;charset=UTF-8",
      "Cache-Control": "s-maxage=360, stale-while-revalidate",
    },
  });
}

function markdownUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${process.env.NEXT_PUBLIC_HOST}/docs-markdown${path.replace(
    /^\/docs/,
    ""
  )}`;
}

type NavItem = NavGroup | NavLink | NavSection | NavLinkGroup;

/**
 * Flattens one top-level nav section into H2-sized groups of links. A nav
 * group's path ("Platform › Durable Execution") names its section; a
 * NavLinkGroup label applies to the links after it in the same list.
 */
function navSections(
  rootTitle: string,
  items: NavItem[]
): { title: string; links: string[] }[] {
  const out: { title: string; links: string[] }[] = [];
  const walk = (path: string[], list: NavItem[]) => {
    let label: string | null = null;
    const links: string[] = [];
    const nested: [string[], NavItem[]][] = [];
    for (const item of list) {
      if ("links" in item) {
        nested.push([[...path, item.title], item.links]);
      } else if ("href" in item) {
        const name = label ? `${label}: ${item.title}` : item.title;
        links.push(`- [${name}](${markdownUrl(item.href)})`);
      } else {
        label = item.title;
      }
    }
    if (links.length > 0) {
      const sub = path.slice(1).join(" › ");
      out.push({ title: sub ? `${path[0]}: ${sub}` : path[0], links });
    }
    for (const [p, l] of nested) walk(p, l);
  };
  walk([rootTitle], items);
  return out;
}
