"""Jalankan di folder kerja (berisi index.html, mesin.js, episode.js, data.json, node_modules).
  python3 render.py --cek            -> cek.jpg: 2 frame per adegan (Read sebelum render penuh)
  python3 render.py --cek 3.2,10     -> cek.jpg pada detik tertentu
  python3 render.py bisu.mp4         -> render penuh 1080x1920 30 fps, 2 proses (±8 menit; jalankan di background)"""
import functools,http.server,json,math,os,subprocess,sys,threading
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=os.getcwd()));threading.Thread(target=srv.serve_forever,daemon=True).start()
D=json.load(open('data.json'));N=math.ceil(D['dur']*30)
def buka(p):
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']).new_page(viewport={'width':1080,'height':1920})
    err=[];g.on('pageerror',lambda e:(err.append(1),print('GALAT:',e,flush=True)));g.goto(f'http://127.0.0.1:{srv.server_port}/index.html')
    for _ in range(240):
        if err:sys.exit(1)
        if g.evaluate('!!window.ready'):return g
        g.wait_for_timeout(500)
    sys.exit('Halaman tidak siap')
def bagian(a,b,o):
    ff=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -framerate 30 -c:v mjpeg -i - -c:v libx264 -crf 17 -preset veryfast -pix_fmt yuv420p {o}'.split(),stdin=subprocess.PIPE)
    with sync_playwright() as p:
        g=buka(p)
        for i in range(a,b):
            g.evaluate(f'frame({i/30})');ff.stdin.write(g.screenshot(type='jpeg',quality=93))
            if i%150==0:print('frame',i,'/',N,flush=True)
    ff.stdin.close();sys.exit(ff.wait())
if sys.argv[1]=='--cek':
    B=D['beats']+[D['dur']]
    ts=[float(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else [B[i]+(B[i+1]-B[i])*u for i in range(len(B)-1) for u in(.4,.92)]
    with sync_playwright() as p:
        g=buka(p)
        for i,t in enumerate(ts):g.evaluate(f'frame({t})');g.screenshot(path=f'.cek{i:03d}.jpg',type='jpeg',quality=88)
    k=min(6,len(ts));subprocess.run(['ffmpeg','-v','error','-y','-i','.cek%03d.jpg','-vf',f'scale=360:-1,tile={k}x{math.ceil(len(ts)/k)}','-frames:v','1','cek.jpg'],check=True)
    for f in os.listdir('.'):
        if f.startswith('.cek'):os.remove(f)
    print('cek.jpg',[round(t,1) for t in ts])
elif sys.argv[1]=='--bagian':bagian(int(sys.argv[2]),int(sys.argv[3]),sys.argv[4])
else:
    m=N//2;ps=[subprocess.Popen([sys.executable,__file__,'--bagian',str(a),str(b),o]) for a,b,o in((0,m,'.b1.mp4'),(m,N,'.b2.mp4'))]
    if any([p.wait() for p in ps]):sys.exit('Render gagal')
    open('.b.txt','w').write("file .b1.mp4\nfile .b2.mp4\n")
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','.b.txt','-c','copy',sys.argv[1]],check=True)
    for f in('.b1.mp4','.b2.mp4','.b.txt'):os.remove(f)
    print('SELESAI',sys.argv[1])
