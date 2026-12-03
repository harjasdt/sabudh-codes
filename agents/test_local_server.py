"""Test local_mcp_server.py without the Inspector or Node.js.

Run from this folder, with the venv that has mcp installed:
    python test_local_server.py

It starts the server over stdio (like the notebook does), lists the tools,
and calls each one once.
"""
import asyncio
import sys

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

CALLS = [
    ("get_order_status", {"order_id": "A42"}),
    ("get_order_total", {"order_id": "B17"}),
    ("list_orders", {}),
]


async def main():
    params = StdioServerParameters(command=sys.executable, args=["local_mcp_server.py"])
    async with stdio_client(params) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()

            tools = (await session.list_tools()).tools
            print("Tools:", [t.name for t in tools], "\n")

            for name, args in CALLS:
                result = await session.call_tool(name, args)
                print(f"{name}({args}) -> {[c.text for c in result.content]}")


asyncio.run(main())
