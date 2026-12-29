const home = "~/.t3/codex";
const config = `${home}/config.toml`;

export const agent = {
  id: "codex-dev",
  name: "Codex Dev",
  // Magpie loads agent icons separately and its JS runtime cannot import package.json.
  icon: "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2032%2032'%20fill='none'%20stroke-width='3.5'%20stroke-linecap='round'%20stroke-linejoin='round'%3E%3Crect%20width='32'%20height='32'%20rx='8'%20fill='%235145d8'/%3E%3Cpath%20d='m7%2010%206%206-6%206'%20stroke='white'/%3E%3Cpath%20d='M17%209.5h7.5l-5.5%206h2.5a3.5%203.5%200%200%201%200%207H17'%20stroke='%2385ffe1'/%3E%3C/svg%3E",
  dir: home,
  config,
  library: { mcp: config, mcpFormat: "codex" },
};

// Magpie requires a connect hook when an agent declares no model field.
export function connect() {
  throw new Error("Use Library → MCP for Codex Dev. Keep model routing in your T3 Code provider.");
}
