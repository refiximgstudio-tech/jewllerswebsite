"""
Nandlal Jewellers (नंदलाल ज्वेलर) — Local Development Server
Binds loopback (IPv4/IPv6) with automatic port fallback (default 8080),
proper ES-module MIME types, dotfile/directory blocking, and security headers.
"""

from __future__ import annotations

import errno
import functools
import socket
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

DEFAULT_PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
ROOT_DIR = Path(__file__).resolve().parent

BLOCKED_PREFIXES = ("__pycache__", "docs")
BLOCKED_FILES = {"serve.py", "update_rates.py", "LICENSE"}

CONTENT_SECURITY_POLICY = "; ".join([
    "default-src 'self'",
    "script-src 'self' https://cdn.jsdelivr.net 'sha256-7HAzeTQbdi4IbDPYbn9oaMmg288/HD1abs7r9XD3R8s='",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https:",
    "connect-src 'self' https://cdn.jsdelivr.net",
    "frame-src https://maps.google.com https://www.google.com",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
])


class JewelleryHTTPHandler(SimpleHTTPRequestHandler):
    server_version = "NandlalDev"
    sys_version = ""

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

    def end_headers(self) -> None:
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        self.send_header("Content-Security-Policy", CONTENT_SECURITY_POLICY)
        super().end_headers()

    def _is_blocked_path(self, raw_path: str) -> bool:
        clean_path = unquote(urlsplit(raw_path).path)
        parts = [p for p in clean_path.split("/") if p]
        if not parts:
            return False
        if any(part.startswith(".") or part == ".." for part in parts):
            return True
        if parts[0] in BLOCKED_PREFIXES:
            return True
        if len(parts) == 1 and parts[0] in BLOCKED_FILES:
            return True
        if clean_path.lower().endswith((".py", ".pyc", ".env")):
            return True
        return False

    def do_GET(self) -> None:
        if self._is_blocked_path(self.path):
            self.send_error(404, "File not found")
            return
        super().do_GET()

    def do_HEAD(self) -> None:
        if self._is_blocked_path(self.path):
            self.send_error(404, "File not found")
            return
        super().do_HEAD()

    def list_directory(self, path: str):
        self.send_error(403, "Directory listing is disabled")
        return None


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
        return DualStackServer(("::1", port), handler)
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
    print("Nandlal Jewellers server running (loopback only):")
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
