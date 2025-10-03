# MCP Server

## npm run start
Será gerado os arquivos dentro da pasta **dist**, a partir disso, importar o arquivo mcp.js dentro do Cursor ou Windsurf.  
O projeto não precisa estar rodando!

### mcp_config.json (cursor ou windsurf)
```json
{
  "mcpServers": {
    "git": {
      "command": "uvx",
      "args": [
        "mcp-server-git"
      ],
      "env": {}
    },
    "deeplink-mcp": {
      "command": "node",
      "args": [
        "/Users/youruser/projects/mcp-demo/dist/mcp.js"
      ]
    }
  }
}
