#!/usr/bin/env python3
"""Reels beranimasi nger.tihukum 2026-12-19 — Tetangga bangun rumah melewati batas tanah (Pasal 1365 KUHPerdata; pengembalian batas di Kantor Pertanahan)
Render: HTML + animasi CSS -> Playwright (animasi dijeda, currentTime per frame) -> ffmpeg.
Font: npm i @fontsource/poppins @fontsource/inter (di FONT_DIR)."""
import os, subprocess, sys
from playwright.sync_api import sync_playwright

DATE = "2026-12-19"
FONT_DIR = os.environ.get("FONT_DIR", "/home/claude/reelfonts/node_modules/@fontsource")
OUT = sys.argv[1] if len(sys.argv) > 1 else f"{DATE}/nger-tihukum-{DATE}.mp4"
W, H, FPS, DUR = 1080, 1920, 30, 32.0
WORK = os.environ.get("WORK", "/tmp/reel_work")
os.makedirs(WORK, exist_ok=True)

# Adegan: (mulai, selesai) dalam detik
SC = [(0, 3.8), (3.8, 10), (10, 17), (17, 23), (23, 28), (28, 32)]

def scene_css(i, s, e):
    a, b = s / DUR * 100, e / DUR * 100
    f = 0.35 / DUR * 100
    if i == 0:
        kf = f"0%{{opacity:1;transform:none}}{b-f:.3f}%{{opacity:1;transform:none}}{b:.3f}%,100%{{opacity:0;transform:translateY(-30px)}}"
    elif e >= DUR:
        kf = f"0%,{a:.3f}%{{opacity:0;transform:scale(.97)}}{a+f:.3f}%,100%{{opacity:1;transform:none}}"
    else:
        kf = (f"0%,{a:.3f}%{{opacity:0;transform:scale(.97)}}{a+f:.3f}%{{opacity:1;transform:none}}"
              f"{b-f:.3f}%{{opacity:1;transform:none}}{b:.3f}%,100%{{opacity:0;transform:translateY(-30px)}}")
    return f"@keyframes sc{i}{{{kf}}}#s{i}{{animation:sc{i} {DUR}s linear both}}"

def rise(t, extra=""):
    return f'style="animation:rise .6s ease-out {t:.2f}s both;{extra}"'

CSS = f"""
@font-face{{font-family:PX;src:url(file://{FONT_DIR}/poppins/files/poppins-latin-700-normal.woff2) format('woff2');font-weight:700}}
@font-face{{font-family:PX;src:url(file://{FONT_DIR}/poppins/files/poppins-latin-ext-700-normal.woff2) format('woff2');font-weight:700;unicode-range:U+0100-024F,U+2013}}
@font-face{{font-family:IN;src:url(file://{FONT_DIR}/inter/files/inter-latin-600-normal.woff2) format('woff2');font-weight:600}}
@font-face{{font-family:IN;src:url(file://{FONT_DIR}/inter/files/inter-latin-800-normal.woff2) format('woff2');font-weight:800}}
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:{W}px;height:{H}px;overflow:hidden;background:#12161F;color:#F4F5F8;font-family:IN;font-weight:600}}
#bg{{position:absolute;inset:-300px;background:radial-gradient(circle at 25% 20%,rgba(245,183,0,.16),transparent 45%),radial-gradient(circle at 80% 75%,rgba(70,100,170,.28),transparent 50%),#12161F;animation:drift {DUR}s ease-in-out both}}
@keyframes drift{{0%{{transform:translate(0,0) rotate(0)}}50%{{transform:translate(120px,90px) rotate(4deg)}}100%{{transform:translate(-60px,180px) rotate(-3deg)}}}}
#prog{{position:absolute;top:0;left:0;height:12px;background:#F5B700;animation:prog {DUR}s linear both}}
@keyframes prog{{from{{width:0}}to{{width:100%}}}}
#wm{{position:absolute;bottom:250px;left:0;right:0;text-align:center;font-family:PX;font-size:40px;color:#F5B700;letter-spacing:1px}}
.sc{{position:absolute;left:84px;right:84px;top:250px;height:1250px;display:flex;flex-direction:column;justify-content:center}}
h1{{font-family:PX;font-weight:700;font-size:92px;line-height:1.12}}
h2{{font-family:PX;font-weight:700;font-size:76px;line-height:1.15;margin-bottom:56px}}
p{{font-size:54px;line-height:1.35}}
.y{{color:#F5B700}}
.tag{{display:inline-block;align-self:flex-start;background:#F5B700;color:#12161F;font-family:PX;font-size:38px;padding:10px 28px;border-radius:40px;margin-bottom:44px}}
.mark{{position:relative;display:inline-block;padding:0 14px;animation:ink .4s ease-out var(--d) both}}
@keyframes ink{{from{{color:#F4F5F8}}to{{color:#12161F}}}}
.mark .bar{{position:absolute;left:0;top:6px;bottom:2px;background:#F5B700;border-radius:10px;z-index:-1;animation:grow .9s ease-out var(--d) both}}
.mark{{z-index:0}}
@keyframes grow{{from{{width:0}}to{{width:100%}}}}
@keyframes rise{{from{{opacity:0;transform:translateY(40px)}}to{{opacity:1;transform:none}}}}
.pt{{display:flex;align-items:flex-start;gap:36px;margin-bottom:58px}}
.num{{flex:none;width:104px;height:104px;border-radius:50%;background:#F5B700;color:#12161F;font-family:PX;font-size:46px;display:flex;align-items:center;justify-content:center}}
.pt .tx{{font-size:54px;line-height:1.3;padding-top:8px}}
.pt b{{font-family:PX;font-weight:700;color:#F5B700;display:block;font-size:58px}}
.card{{background:#1C2230;border:3px solid #F5B700;border-radius:36px;padding:60px 56px}}
.card .lbl{{font-size:36px;color:#9AA3B5;letter-spacing:3px;margin-bottom:24px}}
.card .law{{font-family:PX;font-size:62px;line-height:1.2;color:#F5B700;margin-bottom:36px}}
.card p{{font-size:52px}}
.small{{font-size:40px;color:#9AA3B5;margin-top:70px}}
""" + "".join(scene_css(i, s, e) for i, (s, e) in enumerate(SC))

s = [x[0] for x in SC]
BODY = f"""
<div id="bg"></div><div id="prog"></div>
<div class="sc" id="s0">
  <span class="tag">TANYA HUKUM</span>
  <h1>Tetangga bangun rumah <span class="y">melewati batas tanahmu?</span></h1>
</div>
<div class="sc" id="s1">
  <span class="tag" {rise(s[1]+.2)}>JAWABAN SINGKAT</span>
  <h2 {rise(s[1]+.4)}>Kamu berhak menuntut</h2>
  <div style="font-size:64px;font-family:PX"><p {rise(s[1]+1.0,"font-size:inherit")}><span class="mark" style="--d:{s[1]+2.0}s"><span class="bar"></span>tanahmu kembali.</span></p></div>
  <div style="margin-top:50px;color:#9AA3B5"><p {rise(s[1]+2.6)}>Mulai dari data dan musyawarah, baru jalur pengadilan.</p></div>
</div>
<div class="sc" id="s2">
  <h2 {rise(s[2]+.2)}>Langkah <span class="y">pertama</span></h2>
  <div class="pt" {rise(s[2]+.9)}><div class="num">1</div><div class="tx"><b>Cek sertifikat</b>Lihat batas di sertifikat dan surat ukur.</div></div>
  <div class="pt" {rise(s[2]+2.4)}><div class="num">2</div><div class="tx"><b>Minta ukur ulang</b>Ajukan pengembalian batas ke Kantor Pertanahan.</div></div>
  <div class="pt" {rise(s[2]+3.9)}><div class="num">3</div><div class="tx"><b>Musyawarah</b>Libatkan RT/RW atau kelurahan, tulis kesepakatannya.</div></div>
</div>
<div class="sc" id="s3">
  <h2 {rise(s[3]+.2)}>Kalau <span class="y">buntu</span></h2>
  <div class="pt" {rise(s[3]+.9)}><div class="num">✓</div><div class="tx">Kirim teguran tertulis (somasi).</div></div>
  <div class="pt" {rise(s[3]+2.1)}><div class="num">✓</div><div class="tx">Gugat perbuatan melawan hukum ke pengadilan negeri.</div></div>
  <div class="pt" {rise(s[3]+3.3)}><div class="num">✓</div><div class="tx">Tuntut tanah dikembalikan atau ganti rugi.</div></div>
</div>
<div class="sc" id="s4">
  <div class="card" {rise(s[4]+.2)}>
    <div class="lbl">DASAR HUKUM</div>
    <div class="law">Pasal 1365<br>KUHPerdata</div>
    <p>Perbuatan melanggar hukum yang merugikan orang lain wajib mengganti kerugian.</p>
  </div>
</div>
<div class="sc" id="s5" style="align-items:center;text-align:center">
  <div style="font-size:84px"><h1 {rise(s[5]+.2,"font-size:inherit")}>Batas jelas,<br><span class="y">tetangga tetap rukun.</span></h1></div>
  <div style="margin-top:60px;font-family:PX;font-size:60px"><p {rise(s[5]+1.0,"font-size:inherit")}>Ikuti <span class="y">@nger.tihukum</span></p></div>
  <p style="font-size:44px;margin-top:40px" {rise(s[5]+1.4)}>Penjelasan lengkap: carousel malam ini</p>
  <p class="small" style="margin-top:40px" {rise(s[5]+1.8)}>Informasi umum, bukan nasihat hukum.</p>
</div>
<div id="wm">@nger.tihukum</div>
"""

html_path = os.path.join(WORK, "reel.html")
with open(html_path, "w") as f:
    f.write(f"<!doctype html><html><head><meta charset=utf-8><style>{CSS}</style></head><body>{BODY}</body></html>")

N = int(DUR * FPS)
ff = subprocess.Popen([
    "ffmpeg", "-y", "-loglevel", "error",
    "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
    "-f", "lavfi", "-i", f"anoisesrc=color=pink:duration={DUR}:sample_rate=44100",
    "-filter:a", f"lowpass=f=900,highpass=f=80,volume=0.18,afade=t=in:d=1,afade=t=out:st={DUR-2}:d=2",
    "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-crf", "18", "-preset", "veryfast",
    "-pix_fmt", "yuv420p", "-r", str(FPS), "-c:a", "aac", "-b:a", "128k", "-shortest",
    "-movflags", "+faststart", OUT], stdin=subprocess.PIPE)

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
    pg.goto("file://" + html_path)
    pg.evaluate("document.fonts.ready.then(()=>true)")
    pg.evaluate("Promise.all([...document.fonts].map(f=>f.load()))")
    pg.evaluate("document.getAnimations().forEach(a=>a.pause())")
    keys = {0, int(5.5*FPS), int(7.5*FPS), int(13.5*FPS), int(25*FPS), N-1}
    for i in range(N):
        t = i * 1000 / FPS
        pg.evaluate(f"document.getAnimations().forEach(a=>a.currentTime={t})")
        img = pg.screenshot(type="jpeg", quality=92)
        ff.stdin.write(img)
        if i in keys:
            open(os.path.join(WORK, f"key_{i:04d}.jpg"), "wb").write(img)
    b.close()
ff.stdin.close()
ff.wait()
print("OK", OUT, ff.returncode)
