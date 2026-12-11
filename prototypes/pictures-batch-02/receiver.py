import http.server, os, re
OUT='/private/tmp/claude-501/-Users-michaelchabin--CW/de10e3d9-86be-4c97-bff3-7bb5add76a12/scratchpad/maps'
class H(http.server.BaseHTTPRequestHandler):
    def _cors(self):
        self.send_header('Access-Control-Allow-Origin','*'); self.send_header('Access-Control-Allow-Methods','POST, OPTIONS'); self.send_header('Access-Control-Allow-Headers','Content-Type')
    def do_OPTIONS(self):
        self.send_response(204); self._cors(); self.end_headers()
    def do_POST(self):
        name=re.sub(r'[^a-z0-9-]','',self.path.strip('/').lower()) or 'map'
        n=int(self.headers.get('Content-Length','0')); data=self.rfile.read(n)
        open(os.path.join(OUT,name+'.png'),'wb').write(data)
        self.send_response(200); self._cors(); self.end_headers(); self.wfile.write(b'ok %d'%len(data))
    def log_message(self,*a): pass
http.server.HTTPServer(('127.0.0.1',8777),H).serve_forever()
