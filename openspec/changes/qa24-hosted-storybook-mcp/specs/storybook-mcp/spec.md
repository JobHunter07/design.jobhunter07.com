# Storybook MCP
## Requirement: Hosted read-only MCP
Agents SHALL query design knowledge at https://design-mcp.jobhunter07.com/mcp via tools
docs-list, docs-show, stories-find-by-component, get-storybook-story-instructions, tokens.
### Scenario: Agent builds UI
- WHEN an agent starts UI/design work
- THEN it queries tokens/guidelines/stories first and reuses existing designs
