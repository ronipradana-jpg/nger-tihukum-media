#!/usr/bin/env python3
"""Reels BERWARNA bernarator @nger.tihukum (gaya baru sejak 21 Des 2026).

Pemakaian:
    FONT_DIR=/home/claude/reelfonts/node_modules/@fontsource \
    python3 template/reel_warna.py YYYY-MM-DD/spec-warna.json YYYY-MM-DD/nger-tihukum-YYYY-MM-DD.mp4

spec-warna.json berisi:
  dur     : durasi video (detik) = akhir narasi + ±1,3 dtk
  words   : daftar {"text","start","end"} dari ElevenLabs (waktu per kata narasi)
  scenes  : daftar {"s","e","c1","c2","html"}; c1/c2 = dua warna gradien latar adegan,
            html = isi adegan. Elemen di dalam html yang punya data-at="detik" muncul
            dengan animasi pop (skala memantul + naik) pada detik itu (waktu video absolut).
            data-bar="persen" = batang grafik yang tumbuh; data-count="angka" = angka menghitung naik.
            Elemen tanpa data-at langsung tampil (dipakai untuk pengait di frame 0).
Render: halaman HTML dengan fungsi render(t) deterministik -> Playwright screenshot per frame -> ffmpeg.
Audio di MP4 ini hanya hening; setelahnya jalankan tambah_musik.py lalu campur narasi (lihat SOP).
"""
import json, os, subprocess, sys
from playwright.sync_api import sync_playwright

spec = json.load(open(sys.argv[1]))
OUT = sys.argv[2]
FONT_DIR = os.environ.get("FONT_DIR", "/home/claude/reelfonts/node_modules/@fontsource")
W, H, FPS = 1080, 1920, 30
DUR = float(spec["dur"])
WORK = os.environ.get("WORK", "/tmp/reel_work")
os.makedirs(WORK, exist_ok=True)

CSS = f"""
@font-face{{font-family:PX;src:url(file://{FONT_DIR}/poppins/files/poppins-latin-700-normal.woff2) format('woff2');font-weight:700}}
@font-face{{font-family:PX;src:url(file://{FONT_DIR}/poppins/files/poppins-latin-800-normal.woff2) format('woff2');font-weight:800}}
@font-face{{font-family:PX;src:url(file://{FONT_DIR}/poppins/files/poppins-latin-ext-700-normal.woff2) format('woff2');font-weight:700;unicode-range:U+0100-024F,U+2013}}
@font-face{{font-family:IN;src:url(file://{FONT_DIR}/inter/files/inter-latin-600-normal.woff2) format('woff2');font-weight:600}}
@font-face{{font-family:IN;src:url(file://{FONT_DIR}/inter/files/inter-latin-800-normal.woff2) format('woff2');font-weight:800}}
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:{W}px;height:{H}px;overflow:hidden;background:#12161F;color:#fff;font-family:IN;font-weight:600}}
.bg{{position:absolute;inset:0;opacity:0}}
.blob{{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55;mix-blend-mode:screen}}
.shape{{position:absolute;opacity:.35}}
#prog{{position:absolute;top:0;left:0;height:14px;background:linear-gradient(90deg,#FF4D8D,#F5B700,#2EE6A8,#38B6FF,#A66BFF);z-index:5}}
#wm{{position:absolute;bottom:236px;left:0;right:0;text-align:center;font-family:PX;font-size:40px;color:#fff;opacity:.9;z-index:5;letter-spacing:1px}}
.sc{{position:absolute;left:72px;right:72px;top:250px;height:1080px;display:flex;flex-direction:column;justify-content:center;opacity:0;z-index:3}}
.tag{{display:inline-block;align-self:flex-start;background:#fff;color:#12161F;font-family:PX;font-size:40px;padding:12px 32px;border-radius:40px;margin-bottom:40px;box-shadow:0 10px 30px rgba(0,0,0,.25)}}
h1{{font-family:PX;font-weight:800;font-size:96px;line-height:1.08;text-shadow:0 8px 30px rgba(0,0,0,.25)}}
h2{{font-family:PX;font-weight:800;font-size:78px;line-height:1.12;margin-bottom:44px;text-shadow:0 6px 24px rgba(0,0,0,.25)}}
p{{font-size:52px;line-height:1.3}}
.y{{color:#FFE14D}}
.card{{background:rgba(255,255,255,.16);border:3px solid rgba(255,255,255,.55);border-radius:40px;padding:44px 48px;backdrop-filter:blur(6px);box-shadow:0 20px 50px rgba(0,0,0,.25)}}
.row{{display:flex;align-items:center;gap:34px;margin-bottom:34px}}
.ic{{flex:none;width:130px;height:130px;border-radius:36px;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 30px rgba(0,0,0,.25)}}
.ic svg{{width:84px;height:84px}}
.big{{font-family:PX;font-weight:800;font-size:200px;line-height:1}}
#sub{{position:absolute;left:60px;right:60px;top:1350px;text-align:center;z-index:6}}
#sub span{{display:inline-block;font-family:PX;font-weight:800;font-size:54px;padding:6px 10px;margin:0 2px;border-radius:14px;color:#fff;text-shadow:0 3px 12px rgba(0,0,0,.6)}}
#sub span.on{{background:#FFE14D;color:#12161F;text-shadow:none}}
"""

BLOBS = "".join(f'<div class="blob" id="b{i}"></div>' for i in range(4))
SHAPES = "".join(
    f'<svg class="shape" id="g{i}" width="{80 + (i % 3) * 40}" height="{80 + (i % 3) * 40}" viewBox="0 0 100 100">'
    + ['<circle cx="50" cy="50" r="40" fill="none" stroke="#fff" stroke-width="8"/>',
       '<path d="M50 10v80M10 50h80" stroke="#fff" stroke-width="12" stroke-linecap="round"/>',
       '<rect x="18" y="18" width="64" height="64" rx="14" fill="none" stroke="#fff" stroke-width="8"/>',
       '<polygon points="50,8 92,86 8,86" fill="none" stroke="#fff" stroke-width="8"/>'][i % 4]
    + '</svg>' for i in range(10))
BGS = "".join(f'<div class="bg" id="bg{i}" style="background:linear-gradient(160deg,{sc["c1"]},{sc["c2"]})"></div>'
              for i, sc in enumerate(spec["scenes"]))
SCENES = "".join(f'<div class="sc" id="s{i}">{sc["html"]}</div>' for i, sc in enumerate(spec["scenes"]))

# Subtitel: potong kata menjadi frasa maks 4 kata / berhenti di tanda baca
chunks, cur = [], []
for w in spec["words"]:
    cur.append(w)
    if len(cur) >= 4 or w["text"].rstrip().endswith((".", ",", "?", "!", ":")):
        chunks.append(cur); cur = []
if cur:
    chunks.append(cur)

JS = """
const SC=%s, CH=%s, DUR=%f;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const back=x=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const ease=x=>1-Math.pow(1-x,3);
const BC=['#FF4D8D','#FFB000','#2EE6A8','#5B8CFF'];
function render(t){
  document.getElementById('prog').style.width=(t/DUR*100)+'%%';
  SC.forEach((s,i)=>{
    const fin=i==0?1:clamp((t-s[0])/0.35,0,1), fout=(i==SC.length-1)?1:clamp((s[1]-t)/0.35,0,1);
    const o=Math.min(fin,fout);
    document.getElementById('bg'+i).style.opacity=i==0?1:clamp((t-s[0]+0.2)/0.4,0,1);
    const el=document.getElementById('s'+i);
    el.style.opacity=o; el.style.transform=`translateY(${(1-fin)*40-(1-fout)*40}px) scale(${0.96+0.04*fin})`;
    el.style.visibility=o>0?'visible':'hidden';
  });
  document.querySelectorAll('[data-at]').forEach(e=>{
    const p=clamp((t-parseFloat(e.dataset.at))/0.55,0,1);
    e.style.opacity=clamp(p*2,0,1); e.style.transform=`translateY(${(1-ease(p))*60}px) scale(${0.6+0.4*back(p)})`;
  });
  document.querySelectorAll('[data-bar]').forEach(e=>{
    const p=clamp((t-parseFloat(e.dataset.from))/0.9,0,1);
    e.style.height=(ease(p)*parseFloat(e.dataset.bar)*4.2)+'px';
  });
  document.querySelectorAll('[data-count]').forEach(e=>{
    const p=clamp((t-parseFloat(e.dataset.from))/0.9,0,1);
    e.textContent=Math.round(ease(p)*parseFloat(e.dataset.count))+(e.dataset.suf||'');
  });
  document.querySelectorAll('[data-spin]').forEach(e=>{e.style.transform=`rotate(${Math.sin(t*1.3)*6}deg) scale(${1+Math.sin(t*2.2)*0.04})`;});
  for(let i=0;i<4;i++){const b=document.getElementById('b'+i);
    b.style.left=(540+Math.sin(t*0.35+i*1.7)*420-260)+'px'; b.style.top=(960+Math.cos(t*0.28+i*2.1)*700-260)+'px';
    b.style.width=b.style.height=(520+i*60)+'px'; b.style.background=BC[i];}
  for(let i=0;i<10;i++){const g=document.getElementById('g'+i);
    const y=((i*211+ t*(40+i*6))%%2300)-200; g.style.left=((i*137)%%1000)+'px'; g.style.top=(1920-y)+'px';
    g.style.transform=`rotate(${t*(20+i*7)}deg)`;}
  let h='';
  for(const c of CH){ if(t>=c[0].start-0.05 && t<c[c.length-1].end+0.25){
      h=c.map(w=>`<span class="${(t>=w.start-0.03&&t<w.end+0.12)?'on':''}">${w.text}</span>`).join(''); break;} }
  document.getElementById('sub').innerHTML=h;
}
""" % (json.dumps([[sc["s"], sc["e"]] for sc in spec["scenes"]]), json.dumps(chunks), DUR)

html = (f"<!doctype html><html><head><meta charset=utf-8><style>{CSS}</style></head><body>"
        f"{BGS}{BLOBS}{SHAPES}<div id='prog'></div>{SCENES}<div id='sub'></div><div id='wm'>@nger.tihukum</div>"
        f"<script>{JS}</script></body></html>")
html_path = os.path.join(WORK, "reel_warna.html")
open(html_path, "w").write(html)

N = int(round(DUR * FPS))
ff = subprocess.Popen([
    "ffmpeg", "-y", "-loglevel", "error",
    "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
    "-f", "lavfi", "-i", f"anullsrc=r=44100:cl=stereo",
    "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast",
    "-pix_fmt", "yuv420p", "-r", str(FPS), "-c:a", "aac", "-b:a", "128k", "-t", f"{DUR:.3f}",
    "-movflags", "+faststart", OUT], stdin=subprocess.PIPE)
keys = {0} | {int((sc["e"] - 0.5) * FPS) for sc in spec["scenes"]} | {N - 1}
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
    pg.goto("file://" + html_path)
    pg.evaluate("document.fonts.ready.then(()=>Promise.all([...document.fonts].map(f=>f.load())))")
    for i in range(N):
        pg.evaluate(f"render({i / FPS})")
        img = pg.screenshot(type="jpeg", quality=92)
        ff.stdin.write(img)
        if i in keys:
            open(os.path.join(WORK, f"key_{i:04d}.jpg"), "wb").write(img)
    b.close()
ff.stdin.close()
ff.wait()
print("OK", OUT, ff.returncode)
