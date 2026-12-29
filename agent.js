const home = "~/.t3/codex";
const config = `${home}/config.toml`;

export const agent = {
  id: "codex-dev",
  name: "Codex Dev",
  dir: home,
  config,
  library: { mcp: config, mcpFormat: "codex" },
};

// Magpie requires a connect hook when an agent declares no model field.
export function connect() {
  throw new Error("Use Library → MCP for Codex Dev. Keep model routing in your T3 Code provider.");
}
