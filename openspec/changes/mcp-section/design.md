# Design — MCP Section

- Token source: `src/design/tokens/jh-theme.ts` (shared `--jh-*` model,
  11 colors + radius + density + font pairing). Balanced Stone is the
  default story args; Dark / Sage Trailhead / Slate Dispatch are preset
  story variants; every token is a Storybook color control.
- Components: `src/components/mcp/` (`McpSection.tsx`) — McpHome,
  MyKeys, CreateKeyWizard, ConnectYourAgent, ToolDirectory, McpGuides,
  ActivityLog, McpPhone. CSS variables only; no raw hex in components
  except the on-accent white the Themes previews already use.
- Stories: `src/stories/mcp/` — MCP/Home, MCP/My Keys,
  MCP/Create Key Wizard, MCP/Connect Your Agent, MCP/Tool Directory,
  MCP/Guides, MCP/Activity Log, MCP/Phone. Shared control args in
  `themeArgs.ts` so every screen carries the same controls.
- Tool Directory data is the live 29-tool list (verified Dec 23 2026
  against the running MCP server): 14 Profile, Range & Imports,
  10 Themes & Settings, 5 Support. Read/write and confirm-before-write
  are labelled per tool.
- Safety copy is the product truth: a key reaches only its owner's
  account, imports and support writes are confirm-before-write, keys
  can be revoked one at a time or all at once, copy-once means the
  full key is shown a single time.
- Mock labelling: every screen carries a "Mock data" pill; key values
  are `jh07_MOCK_…` fakes. The endpoint shown is the planned
  `https://mcp.jobhunter07.com/mcp`.
- Tagline (Brian, Dec 22): "Agentic job hunting to the fullest."
