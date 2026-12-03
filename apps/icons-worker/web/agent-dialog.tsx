import * as React from "react";

import { Badge } from "@paneui/ui/components/badge";
import { CodeBlock, CodeGroup } from "@paneui/ui/components/code-block";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@paneui/ui/components/dialog";

import { T, buildAgentPrompt, useSiteLocale, useT } from "./types";

const MCP_TOOLS = ["search_icons", "get_icon", "list_categories", "add_icon", "update_icon", "delete_icon"] as const;

export function AgentDialog({
  open,
  onOpenChange,
  totalCount,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  totalCount: number;
}) {
  const t = useT();
  const locale = useSiteLocale();
  const origin = typeof window !== "undefined" ? window.location.origin : "https://icons.paneui.dev";
  const mcpUrl = `${origin}/mcp`;

  const snippets = React.useMemo(
    () => ({
      claude: `claude mcp add --transport http paneui-icons ${mcpUrl}`,
      cursor: JSON.stringify(
        {
          mcpServers: {
            "paneui-icons": {
              url: mcpUrl,
            },
          },
        },
        null,
        2,
      ),
      codex: `codex mcp add paneui-icons --url ${mcpUrl}`,
      vscode: JSON.stringify(
        {
          servers: {
            "paneui-icons": {
              type: "http",
              url: mcpUrl,
            },
          },
        },
        null,
        2,
      ),
      write: JSON.stringify(
        {
          mcpServers: {
            "paneui-icons": {
              url: mcpUrl,
              headers: {
                Authorization: "Bearer YOUR_ICON_MCP_WRITE_TOKEN",
              },
            },
          },
        },
        null,
        2,
      ),
      prompt: buildAgentPrompt(mcpUrl, totalCount, locale),
    }),
    [mcpUrl, totalCount, locale],
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>
            <T en="Use PaneUI Icons in your agent" zh="在编程 Agent 中连接云端图标库" />
          </DialogTitle>
          <DialogDescription>
            <T
              en="Connect the HTTP MCP server to search icons or write new glyphs directly to D1."
              zh="连接 HTTP MCP 服务按语义检索图标，或携带写入令牌向 D1 在线发布新图标。"
            />
          </DialogDescription>
        </DialogHeader>

        <CodeGroup defaultValue="Claude Code" className="[&_code]:break-all">
          <CodeBlock title="Claude Code" icon={false} wrap maxHeight={220}>
            <pre>
              <code>{snippets.claude}</code>
            </pre>
          </CodeBlock>
          <CodeBlock title="Cursor" icon={false} wrap maxHeight={220}>
            <pre>
              <code>{snippets.cursor}</code>
            </pre>
          </CodeBlock>
          <CodeBlock title="Codex" icon={false} wrap maxHeight={220}>
            <pre>
              <code>{snippets.codex}</code>
            </pre>
          </CodeBlock>
          <CodeBlock title="VS Code" icon={false} wrap maxHeight={220}>
            <pre>
              <code>{snippets.vscode}</code>
            </pre>
          </CodeBlock>
          <CodeBlock title={t({ en: "Write Token", zh: "写入令牌" })} icon={false} wrap maxHeight={220}>
            <pre>
              <code>{snippets.write}</code>
            </pre>
          </CodeBlock>
          <CodeBlock title={t({ en: "AI Prompt", zh: "提示词" })} icon={false} wrap maxHeight={220}>
            <pre>
              <code>{snippets.prompt}</code>
            </pre>
          </CodeBlock>
        </CodeGroup>

        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-ui-xs text-muted-foreground">
            <T en="MCP tools" zh="MCP 工具" />
          </span>
          {MCP_TOOLS.map((toolName) => (
            <Badge key={toolName} variant="chip" size="sm" className="font-mono">
              {toolName}
            </Badge>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
