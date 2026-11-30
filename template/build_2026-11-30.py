import os, subprocess
OUT = os.path.dirname(os.path.abspath(__file__))
CSS = """
@font-face{font-family:P;src:url(file:///usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf);font-weight:700}
@font-face{font-family:PX;src:url(file:///usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf);font-weight:700}
@font-face{font-family:I;src:url(file:///usr/share/fonts/opentype/inter/Inter-Regular.otf);font-weight:400}
@font-face{font-family:IS;src:url(file:///usr/share/fonts/opentype/inter/Inter-SemiBold.otf);font-weight:600}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px;overflow:hidden}
body{background:#12161F;color:#F3EFE6;font-family:I;position:relative}
.wrap{position:absolute;inset:0;padding:96px 88px}
.top{display:flex;justify-content:space-between;align-items:center;font-family:IS;font-size:26px;letter-spacing:1px;color:#9BA3B4}
.brand{color:#F5B700}
.tag{display:inline-block;background:#F5B700;color:#12161F;font-family:P;font-size:24px;letter-spacing:2px;padding:10px 22px;border-radius:6px;margin-top:70px}
h1{font-family:PX;font-size:104px;line-height:1.05;margin-top:40px;letter-spacing:-1px}
h2{font-family:P;font-size:78px;line-height:1.12;margin-top:36px}
.hl{color:#F5B700}
p{font-size:40px;line-height:1.5;color:#D6D2C8;margin-top:32px}
.big{font-family:P;font-size:44px;color:#F3EFE6;line-height:1.3}
ul{list-style:none;margin-top:40px}
li{font-size:39px;line-height:1.4;padding:26px 0 26px 70px;position:relative;border-bottom:1px solid #262C3A;color:#E6E2D8}
li:before{content:attr(data-i);position:absolute;left:0;top:26px;font-family:P;color:#F5B700;font-size:36px}
li b{font-family:IS;color:#F3EFE6}
.box{margin-top:44px;border-left:8px solid #F5B700;background:#1B2130;padding:34px 40px;border-radius:0 10px 10px 0;font-size:37px;line-height:1.45;color:#E6E2D8}
.foot{position:absolute;left:88px;right:88px;bottom:72px;display:flex;justify-content:space-between;align-items:center;font-family:IS;font-size:24px;color:#6F788B}
.swipe{color:#F5B700;font-family:P;font-size:28px}
.law{display:flex;gap:28px;align-items:flex-start;padding:32px 0;border-bottom:1px solid #262C3A}
.law .k{min-width:250px;font-family:P;font-size:38px;color:#F5B700}
.law .v{font-size:38px;line-height:1.4;color:#E6E2D8}
.wrap>*:not(.scale){position:relative;z-index:1}
.scale{position:absolute;z-index:0;right:-60px;bottom:120px;font-family:PX;font-size:520px;color:#1A1F2B;line-height:1}
"""
def page(n, total, body, swipe=True):
    s = '<span class="swipe">Geser →</span>' if swipe else '<span></span>'
    return f"""<html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="wrap">
<div class="top"><span class="brand">@nger.tihukum</span><span>{n}/{total}</span></div>{body}</div>
<div class="foot"><span>Literasi hukum, bahasa sehari-hari</span>{s}</div></body></html>"""
T=7
D="2026-11-30"
B='style="font-family:IS;color:#F3EFE6"'
Y='style="font-family:IS;color:#F5B700"'
slides = [
page(1,T,"""<div class="scale">§</div><span class="tag">HUKUM &amp; SYARIAH</span>
<h1 style="font-size:96px">Bagi warisan:<br><span class="hl">pakai hukum Islam<br>atau hukum<br>perdata?</span></h1>
<p>Jawabannya tergantung agama pewaris. Begini aturannya.</p>"""),
page(2,T,f"""<span class="tag">JAWABAN SINGKAT</span>
<h2>Pewaris Muslim, <span class="hl">berlaku hukum waris Islam.</span></h2>
<p>Sengketa waris antar-orang Islam menjadi wewenang <b {B}>Pengadilan Agama</b> (Pasal 49 UU Peradilan Agama, diubah UU 3/2006). Pedomannya Kompilasi Hukum Islam (KHI).</p>
<div class="box">Dulu ada "hak opsi" untuk memilih hukum perdata. Sejak UU 3/2006, <b {Y}>pilihan itu dihapus.</b></div>"""),
page(3,T,f"""<span class="tag">SIAPA PAKAI APA?</span>
<h2>Dua jalur, <span class="hl">dua pengadilan.</span></h2>
<div style="margin-top:40px">
<div class="law"><span class="k">Muslim</span><span class="v">Hukum waris Islam (KHI). Diselesaikan di Pengadilan Agama.</span></div>
<div class="law"><span class="k">Non-Muslim</span><span class="v">KUHPerdata (BW) atau hukum adat. Diselesaikan di Pengadilan Negeri.</span></div>
</div>
<div class="box">Menurut KHI, ahli waris adalah yang beragama Islam saat pewaris meninggal.</div>"""),
page(4,T,f"""<span class="tag">BEDANYA DI MANA?</span>
<h2>Bagian anak <span class="hl">laki-laki dan perempuan.</span></h2>
<div style="margin-top:40px">
<div class="law"><span class="k">KHI</span><span class="v">Pasal 176: anak laki-laki dan perempuan bersama-sama, perbandingannya 2 : 1.</span></div>
<div class="law"><span class="k">KUHPerdata</span><span class="v">Pasal 852: anak-anak mewaris sama besar, tanpa membedakan jenis kelamin.</span></div>
</div>"""),
page(5,T,f"""<span class="tag">YANG SERING DISALAHPAHAMI</span>
<h2>Boleh dibagi <span class="hl">secara damai.</span></h2>
<p>Pasal 183 KHI: para ahli waris boleh sepakat membagi harta secara damai, <b {B}>setelah masing-masing tahu bagiannya.</b></p>
<div class="box">Jadi bagian 2 : 1 bukan satu-satunya cara. Yang penting semua ahli waris paham haknya dan setuju tanpa paksaan.</div>"""),
page(6,T,f"""<span class="tag">LANGKAH PRAKTIS</span>
<h2>Sebelum membagi, <span class="hl">lakukan ini.</span></h2>
<ul>
<li data-i="01"><b>Data semua ahli waris</b> dan seluruh harta, termasuk utang pewaris.</li>
<li data-i="02"><b>Lunasi utang dan biaya</b> pengurusan jenazah lebih dulu.</li>
<li data-i="03"><b>Urus penetapan ahli waris</b> di Pengadilan Agama atau keterangan waris yang berlaku.</li>
<li data-i="04"><b>Tuangkan kesepakatan tertulis,</b> sebaiknya di hadapan notaris.</li>
</ul>"""),
page(7,T,"""<div class="scale">§</div><span class="tag">INTINYA</span>
<h1 style="font-size:88px">Agama pewaris<br><span class="hl">menentukan<br>hukumnya.</span></h1>
<p class="big" style="margin-top:56px">Simpan &amp; kirim ke keluarga.<br>Ada pertanyaan soal waris? Tulis di komentar.</p>
<p style="font-size:24px;color:#6F788B;margin-top:48px">Informasi umum, bukan nasihat hukum untuk kasus tertentu.</p>""", swipe=False),
]
for i,h in enumerate(slides,1):
    f=os.path.join(OUT,f"s{i}.html"); open(f,"w").write(h)
    png=os.path.join(OUT,f"nger-tihukum-{D}-{i}.png")
    subprocess.run(["google-chrome","--headless=new","--no-sandbox","--disable-gpu","--hide-scrollbars","--allow-file-access-from-files",f"--screenshot={png}","--window-size=1080,1350","--virtual-time-budget=3000","file://"+f],check=True,capture_output=True)
    print(png)
