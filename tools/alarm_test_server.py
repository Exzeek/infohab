#!/usr/bin/env python3
"""Тест сигналізації: локальна копія сайту з НАВМИСНИМИ поломками (лише для перевірки, що сигналізація їх ловить).
  - /seredovyshcha/kit.js віддається порожнім (як під час викладення 13.12.2026);
  - на /kody/ вставлена помилка JavaScript.
Запуск: python3 tools/alarm_test_server.py 8790"""
import http.server, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EMPTY = {"/seredovyshcha/kit.js"}
JSERR = {"/kody/", "/kody/index.html"}


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def log_message(self, *a):
        pass

    def send_body(self, body, ctype):
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = self.path.split("?")[0].split("#")[0]
        if path in EMPTY:
            return self.send_body(b"", "application/javascript")
        if path in JSERR:
            html = open(os.path.join(ROOT, "kody/index.html"), "rb").read()
            html = html.replace(b"</body>", b"<script>alarmTestBroken();</script></body>", 1)
            return self.send_body(html, "text/html; charset=utf-8")
        return super().do_GET()


http.server.ThreadingHTTPServer(("127.0.0.1", int(sys.argv[1] if len(sys.argv) > 1 else 8790)), H).serve_forever()
