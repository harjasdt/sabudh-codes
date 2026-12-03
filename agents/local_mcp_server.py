"""A tiny local MCP server (the "Shop" example from the MCP video).

Run it:
    pip install "mcp[cli]<2"      # <2: langchain-mcp-adapters does not support mcp 2.x yet
    python local_mcp_server.py          # stdio: waits silently for a client, this is normal
    mcp dev local_mcp_server.py         # opens the MCP Inspector to list and call the tools

In langgraph_hosted_mcp.ipynb, the last section starts it for you via stdio,
so you do not need to run it by hand there.

Note: with stdio, stdout carries the protocol. Never print() here; log to stderr.
"""
from mcp.server.fastmcp import FastMCP   # mcp 1.x name. In mcp 2.x this is MCPServer

mcp = FastMCP("Shop")

# Example data, not a real shop.
ORDERS = {
    "A42": {"status": "shipped", "total": 1499, "items": ["USB-C cable", "Phone case"]},
    "B17": {"status": "packing", "total": 5200, "items": ["Mechanical keyboard"]},
    "C03": {"status": "delivered", "total": 350, "items": ["Notebook"]},
}


@mcp.tool()
def get_order_status(order_id: str) -> str:
    """Look up the status of an order by its ID, such as A42."""
    order = ORDERS.get(order_id.upper())
    return order["status"] if order else "order not found"


@mcp.tool()
def get_order_total(order_id: str) -> str:
    """Get the total price in rupees and the items of an order by its ID."""
    order = ORDERS.get(order_id.upper())
    if not order:
        return "order not found"
    return f"Rs {order['total']} for: {', '.join(order['items'])}"


@mcp.tool()
def list_orders() -> list[str]:
    """List all order IDs in the shop."""
    return sorted(ORDERS)


if __name__ == "__main__":
    mcp.run()  # stdio by default

# ---------------------------------------------------------------------------
# How to run and test this server
#
#   python local_mcp_server.py
#       Starts the server over stdio. It looks like it hangs: it is waiting for
#       a client to send messages. That is normal. Ctrl+C to quit.
#
#   npx @modelcontextprotocol/inspector python local_mcp_server.py
#       Opens the MCP Inspector in the browser, already set to
#       STDIO + "python local_mcp_server.py". Click Connect, then Tools,
#       List Tools, pick a tool, enter an order ID such as A42, Run Tool.
#       Needs Node.js (for npx). Run it from the shell where your venv is active.
#
# Why not "mcp dev local_mcp_server.py"?
#   It makes the Inspector start the server with `uv run`, so it fails with
#   "spawn uv ENOENT" if uv is not installed, and uv may use its own mcp
#   version instead of your venv's mcp 1.x.
#
# Connect it to Claude Code:
#   claude mcp add --transport stdio shop -- python local_mcp_server.py
# ---------------------------------------------------------------------------
