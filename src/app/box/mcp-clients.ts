const MCP_URL = "https://mcp.upstash.com/mcp";

export const CLIENTS = [
  {
    name: "Claude Code",
    language: "bash",
    hint: "Run in your terminal, then type /mcp and choose Authenticate",
    code: `claude mcp add --scope user --transport http upstash ${MCP_URL}`,
  },
  {
    name: "Codex",
    language: "toml",
    hint: "Add to ~/.codex/config.toml",
    code: `[mcp_servers.upstash]
url = "${MCP_URL}"`,
  },
  {
    name: "Cursor",
    language: "json",
    hint: "Add to ~/.cursor/mcp.json",
    code: `{
  "mcpServers": {
    "upstash": { "url": "${MCP_URL}" }
  }
}`,
  },
  {
    name: "OpenCode",
    language: "json",
    hint: "Add to ~/.config/opencode/opencode.json",
    code: `{
  "mcp": {
    "upstash": { "type": "remote", "url": "${MCP_URL}" }
  }
}`,
  },
];
