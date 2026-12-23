import asyncio
import httpx

_http_client: httpx.AsyncClient | None = None
_client_lock = asyncio.Lock()

async def get_git_client() -> httpx.AsyncClient:
    global _http_client
    if _http_client is None:
        async with _client_lock:
            if _http_client is None:
                limits = httpx.Limits(max_connections=200, max_keepalive_connections=50)
                timeout = httpx.Timeout(60.0,connect=10.0)
                _http_client = httpx.AsyncClient(
                    limits=limits,
                    timeout=timeout
                )
    return _http_client