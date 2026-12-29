"""Local preview server: http.server plus HTTP Range support.

Python's own `python -m http.server` ignores Range requests, and without them
Chrome cannot seek inside a video. Usage: python tools/serve.py [port]
"""
import os
import re
import socket
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class RangeHandler(SimpleHTTPRequestHandler):
    left = None  # bytes still to send for a partial response

    def end_headers(self):
        self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()

    def send_head(self):
        self.left = None
        path = self.translate_path(self.path)
        m = re.fullmatch(r'bytes=(\d*)-(\d*)', self.headers.get('Range', '').strip())
        if not m or m.groups() == ('', '') or not os.path.isfile(path):
            return super().send_head()
        size = os.path.getsize(path)
        if m[1]:
            start, end = int(m[1]), min(int(m[2] or size - 1), size - 1)
        else:  # bytes=-N means the last N bytes
            start, end = max(size - int(m[2]), 0), size - 1
        if start > end:
            self.send_response(416)
            self.send_header('Content-Range', f'bytes */{size}')
            self.send_header('Content-Length', '0')
            self.end_headers()
            return None
        f = open(path, 'rb')
        f.seek(start)
        self.left = end - start + 1
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(self.left))
        self.end_headers()
        return f

    def copyfile(self, source, outputfile):
        try:
            if self.left is None:
                return super().copyfile(source, outputfile)
            while self.left > 0:
                chunk = source.read(min(65536, self.left))
                if not chunk:
                    break
                outputfile.write(chunk)
                self.left -= len(chunk)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass  # the browser drops the connection whenever someone seeks


class Server(ThreadingHTTPServer):
    # answer on both IPv4 and IPv6, like `python -m http.server` does
    if socket.has_dualstack_ipv6():
        address_family = socket.AF_INET6

        def server_bind(self):
            self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
            super().server_bind()


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    print(f'Serving {os.getcwd()} on http://localhost:{port}')
    try:
        Server(('', port), RangeHandler).serve_forever()
    except KeyboardInterrupt:
        pass
