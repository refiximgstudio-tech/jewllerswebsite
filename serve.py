"""
Nandlal Jewellers (नंदलाल ज्वेलर) — Local Development Server
Binds dual-stack (IPv4 + IPv6) with automatic port fallback (default 8080)
and proper ES-module MIME types so http://localhost:8080/ and http://127.0.0.1:8080/
start cleanly on Windows without address-in-use crashes.
"""

from __future__ import annotations

import errno
import functools
import socket
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

DEFAULT_PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
ROOT_DIR = Path(__file__).resolve().parent


class JewelleryHTTPHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".html": "text/html; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".svg": "image/svg+xml",
        ".glb": "model/gltf-binary",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
    }


class DualStackServer(ThreadingHTTPServer):
    address_family = socket.AF_INET6
    allow_reuse_address = True

    def server_bind(self) -> None:
        self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        super().server_bind()


class IPv4Server(ThreadingHTTPServer):
    address_family = socket.AF_INET
    allow_reuse_address = True


def bind_server(port: int, handler) -> ThreadingHTTPServer:
    try:
        return DualStackServer(("::", port), handler)
    except OSError as exc:
        if exc.errno in (errno.EADDRINUSE, 10048, 98):
            raise
        return IPv4Server(("127.0.0.1", port), handler)


def main() -> None:
    handler = functools.partial(JewelleryHTTPHandler, directory=str(ROOT_DIR))

    server = None
    chosen_port = DEFAULT_PORT
    for candidate in range(DEFAULT_PORT, DEFAULT_PORT + 20):
        try:
            server = bind_server(candidate, handler)
            chosen_port = candidate
            break
        except OSError as exc:
            if exc.errno in (errno.EADDRINUSE, 10048, 98):
                continue
            raise

    if server is None:
        print(f"Error: Ports {DEFAULT_PORT}-{DEFAULT_PORT + 19} are all busy.", file=sys.stderr)
        sys.exit(1)

    if chosen_port != DEFAULT_PORT:
        print(f"Port {DEFAULT_PORT} is already in use; started on port {chosen_port} instead.")
    print("Nandlal Jewellers server running:")
    print(f"  -> http://localhost:{chosen_port}/")
    print(f"  -> http://127.0.0.1:{chosen_port}/")
    sys.stdout.flush()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
