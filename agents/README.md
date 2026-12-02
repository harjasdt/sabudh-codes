# agents

Companion pages for a YouTube series on **AI agents**. Slide-style interactive pages: press **→** to reveal each card or step. Open the HTML files directly in a browser; no server or build step needed.

| # | Video | Page |
|---|-------|------|
| 1 | From LLM to Agent: why LLMs fail, RAG, agents, the definition | [`01_llm_to_agent.html`](01_llm_to_agent.html) |
| 2 | Tools: what they do, how to build one, the API handshake, linking to an agent | [`02_tools.html`](02_tools.html) |
| 3 | Frameworks, ReAct and LangGraph, real-world systems | [`03_frameworks_react_langgraph.html`](03_frameworks_react_langgraph.html) |
| 5 | MCP: why hand-written tools don't scale, MCP vs REST, connect, build and host a server | [`05_mcp.html`](05_mcp.html) |

Keys: → / Space next, ← back, 1–9 jump, A show all, R reset slide, T toggle light/dark.

`shared/` holds the slide engine and styles (same format as the evals series) plus `code.js`, a small code highlighter. The format is captured in the `youtube-slide-html` skill.

Demo replies and numbers marked "scripted", "illustrative" or "example data" on the pages are invented to teach a pattern, not measured. Library snippets are sketches from each project's documented API and were not run; check current docs before running them.
