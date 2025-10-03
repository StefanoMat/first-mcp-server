import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { getAllDeeplinks } from "./deeplink_tools";

async function main() {
  const server = new McpServer({ name: "deeplink-mcp", version: "0.1.0" });

  server.tool(
    "getAllDeeplinks",
    {},
    async (_args) => {
      try {
        const data = await getAllDeeplinks();
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(data, null, 2),
            },
          ],
        };
      } catch (err: any) {
        const message =
          err?.response?.data?.message || err?.message || "Unknown error";
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Failed to fetch deeplinks: ${message}`,
            },
          ],
        };
      }
    }
  );

  const transport = new StdioServerTransport();

  process.on("SIGINT", () => {
    transport.close();
    process.exit(0);
  });
  process.on("SIGTERM", () => {
    transport.close();
    process.exit(0);
  });

  await server.connect(transport);
}

main().catch((err) => {
  console.error("Fatal MCP server error:", err);
  process.exit(1);
});
