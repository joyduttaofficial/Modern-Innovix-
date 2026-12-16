import { useEffect, useRef } from 'react';
import { useData } from '../context/DataContext';
import { AGENT_TOOLS } from '../seo/agent.js';
import { resolveRoute } from '../seo/meta.js';

// WebMCP (https://webmachinelearning.github.io/webmcp/): registers read-only
// tools for in-browser AI agents. Browsers without navigator.modelContext
// skip this entirely. The contact form is also annotated declaratively.

type ToolDef = {
  name: string;
  description: string;
  inputSchema: object;
  annotations?: { readOnlyHint?: boolean };
  execute: (args: Record<string, unknown>) => Promise<unknown>;
};

type ModelContext = {
  registerTool?: (tool: ToolDef) => unknown;
  unregisterTool?: (name: string) => unknown;
  provideContext?: (ctx: { tools: ToolDef[] }) => unknown;
};

const asText = (value: unknown) => ({
  content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }],
});

export const AgentTools: React.FC = () => {
  const { blogs, navigate } = useData();
  const ctx = useRef({ blogs, navigate });
  ctx.current = { blogs, navigate };

  useEffect(() => {
    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!mc || (!mc.registerTool && !mc.provideContext)) return;

    const tools: ToolDef[] = AGENT_TOOLS.map((t) => ({
      name: t.name,
      description: t.description,
      inputSchema: t.inputSchema,
      annotations: { readOnlyHint: true },
      execute: async (args) => {
        const out = t.run(args || {}, { blogs: ctx.current.blogs.filter((b) => b.published !== false) });
        return asText(typeof (out as { markdown?: string }).markdown === 'string' ? (out as { markdown: string }).markdown : out);
      },
    }));

    tools.push({
      name: 'open_page',
      description:
        'Navigate this browser tab to a page on moderninnovix.com, for example "/contact", "/projects" or "/services/website-development".',
      inputSchema: {
        type: 'object',
        properties: { path: { type: 'string', description: 'Page path starting with "/".' } },
        required: ['path'],
        additionalProperties: false,
      },
      execute: async (args) => {
        const path = String(args?.path || '/');
        if (!path.startsWith('/') || path.startsWith('//')) throw new Error('Give a path on this site, starting with "/".');
        const route = resolveRoute(path.split('#')[0], ctx.current.blogs);
        if (route.status !== 200) throw new Error(`No page at ${path}. Call get_page_markdown with "/" to see the site's pages.`);
        ctx.current.navigate(path);
        return asText(`Opened ${path}.`);
      },
    });

    const registered: string[] = [];
    try {
      if (mc.registerTool) {
        for (const tool of tools) {
          mc.registerTool(tool);
          registered.push(tool.name);
        }
      } else {
        mc.provideContext?.({ tools });
      }
    } catch (err) {
      console.warn('WebMCP registration note:', err);
    }

    return () => {
      for (const name of registered) {
        try {
          mc.unregisterTool?.(name);
        } catch {
          /* ignore */
        }
      }
    };
  }, []);

  return null;
};
