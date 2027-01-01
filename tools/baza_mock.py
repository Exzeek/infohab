"""Підмінена Firebase для перевірок: маленький сервер із тими самими правилами запису (tools/firebase-rules/database.rules.json) і справжнім потоком подій.
Вхід: токен «t-<uid>». new_uid() і /signup видають нових учнів, як анонімний вхід. Беруть tools/ekrany_test.py і tools/zberezhennia_test.py."""
import json, queue, threading, time, urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
LOCK = threading.RLock(); DB = {}; SUBS = []; LOG = []; SIGN = []
def sv(v): return int(time.time() * 1000) if isinstance(v, dict) and v.get(".sv") == "timestamp" else {k: x for k, x in ((k, sv(x)) for k, x in v.items()) if x is not None} if isinstance(v, dict) else v
def ks(p): return [k for k in p.strip("/").split("/") if k]
def get(p):
    n = DB
    for k in ks(p):
        n = n[int(k)] if isinstance(n, list) and k.isdigit() and int(k) < len(n) else n.get(k) if isinstance(n, dict) else None
        if n is None: return None
    return n
def setv(p, v):
    K = ks(p); n = DB
    for k in K[:-1]: n = n.setdefault(k, {})
    if v is None: n.pop(K[-1], None)
    else: n[K[-1]] = sv(v)
def tell(p, kind, data):
    for q, L in list(SUBS):
        if p == L or p.startswith(L + "/"): q.put((kind, p[len(L):] or "/", data))
        elif L.startswith(p + "/"): q.put(("put", "/", get(L)))
class H(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def log_message(self, *a): pass
    def out(self, code, body, ct="application/json"):
        b = body.encode(); self.send_response(code)
        for k, v in {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "*", "Access-Control-Allow-Headers": "*", "Content-Type": ct, "Content-Length": len(b)}.items(): self.send_header(k, str(v))
        self.end_headers()
        try: self.wfile.write(b)
        except OSError: pass   # сторінку закрили
    def do_OPTIONS(self): self.out(200, "")
    def do_POST(self):   # анонімний вхід і оновлення ключа
        n = int(self.headers.get("Content-Length") or 0); body = self.rfile.read(n).decode()
        if "signUp" in self.path: SIGN.append(1); i = f"u{len(SIGN)}"; return self.out(200, json.dumps({"idToken": "t-" + i, "refreshToken": "r-" + i, "localId": i, "expiresIn": "3600"}))
        i = urllib.parse.parse_qs(body)["refresh_token"][0][2:]; self.out(200, json.dumps({"id_token": "t-" + i, "refresh_token": "r-" + i, "user_id": i, "expires_in": "3600"}))
    def do(self):
        u = urllib.parse.urlparse(self.path); p = u.path[:-5].strip("/"); uid = (urllib.parse.parse_qs(u.query).get("auth") or ["t-?"])[0][2:]
        n = int(self.headers.get("Content-Length") or 0); body = json.loads(self.rfile.read(n) or "null") if n else None; K = ks(p); m = self.command
        with LOCK:
            own = (get("/".join(K[:2])) or {}).get("owner"); les = get("/".join(K[:2])) is not None
            if m == "GET":
                if not (own == uid or K[2:3] == ["meta"]): return self.out(401, '{"error":"Permission denied"}')
                if "event-stream" in (self.headers.get("Accept") or ""): return self.stream(p)
                return self.out(200, json.dumps(get(p)))
            # правила з tools/firebase-rules/database.rules.json
            may = own == uid or not les and len(K) == 2 or K[2:3] == ["st"] and K[3:4] == [uid] and (get("/".join(K[:4])) is not None or (get("/".join(K[:2]) + "/meta") or {}).get("open") is True)
            if may and K[2:3] == ["st"] and own != uid:
                may = bool((get("/".join(K[:4])) or {}).get("n") or (isinstance(body, dict) and body.get("n"))) and not ((get("/".join(K[:2]) + "/meta") or {}).get("due") or 9e15) < time.time() * 1000
            if not may: LOG.append(("403", m, p)); return self.out(401, '{"error":"Permission denied"}')
            LOG.append((m, p, n, "print=silent" in u.query))
            if m == "PATCH":
                for k, v in body.items(): setv(p + "/" + k, v)
                tell(p, "patch", {k: sv(v) for k, v in body.items()})
            else: setv(p, None if m == "DELETE" else body); tell(p, "put", None if m == "DELETE" else get(p))
        self.out(204 if "print=silent" in u.query else 200, "" if "print=silent" in u.query else json.dumps(body))
    do_GET = do_PUT = do_PATCH = do_DELETE = do
    def stream(self, p):
        q = queue.Queue(); q.put(("put", "/", get(p))); SUBS.append((q, p))
        self.send_response(200); self.send_header("Access-Control-Allow-Origin", "*"); self.send_header("Content-Type", "text/event-stream"); self.send_header("Connection", "close"); self.end_headers()
        self.close_connection = True; LOCK.release()   # потік живе довго: базу не тримаємо
        try:
            while True:
                try: k, a, d = q.get(timeout=5); s = f"event: {k}\ndata: {json.dumps({'path': a, 'data': d})}\n\n"
                except queue.Empty: s = "event: keep-alive\ndata: null\n\n"
                self.wfile.write(s.encode()); self.wfile.flush()
        except OSError: pass
        finally: LOCK.acquire(); [SUBS.remove(x) for x in SUBS[:] if x[0] is q]
srv = ThreadingHTTPServer(("127.0.0.1", 0), H); srv.daemon_threads = True; threading.Thread(target=srv.serve_forever, daemon=True).start(); FB = f"http://127.0.0.1:{srv.server_port}/"
