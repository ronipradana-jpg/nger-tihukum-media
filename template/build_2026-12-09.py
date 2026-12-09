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
D="2026-12-09"
B='style="font-family:IS;color:#F3EFE6"'
slides = [
page(1,T,"""<div class="scale">§</div><span class="tag">KUPAS KASUS VIRAL</span>
<h1 style="font-size:92px">Harta bisa dirampas negara <span class="hl">tanpa vonis pidana?</span></h1>
<p>UU Perampasan Aset baru disahkan DPR. Ini yang perlu Anda tahu.</p>"""),
page(2,T,f"""<span class="tag">JAWABAN SINGKAT</span>
<h2>Bisa, tapi <span class="hl">terbatas dan tetap lewat pengadilan.</span></h2>
<p>UU tentang Perampasan Aset Terkait Tindak Pidana (disahkan DPR <b {B}>19 November 2026</b>) mengenal perampasan aset <b {B}>tanpa putusan pidana</b> terhadap pelaku.</p>
<div class="box">Istilahnya <i>non-conviction based forfeiture</i>. Yang "diadili" asetnya, bukan orangnya.</div>"""),
page(3,T,f"""<span class="tag">KAPAN DIPAKAI?</span>
<h2>Saat pelakunya <span class="hl">tak bisa diadili.</span></h2>
<ul>
<li data-i="01">Tersangka/terdakwa <b>meninggal dunia</b></li>
<li data-i="02"><b>Melarikan diri</b> atau tidak diketahui keberadaannya</li>
<li data-i="03"><b>Sakit permanen</b></li>
</ul>
<p style="font-size:30px;color:#9BA3B4">Menurut pemberitaan pengesahan. Rincian syarat menunggu naskah resmi UU.</p>"""),
page(4,T,f"""<span class="tag">TINDAK PIDANA APA?</span>
<h2>Bukan untuk <span class="hl">semua perkara.</span></h2>
<p style="font-size:37px">Yang disebut dalam pemberitaan antara lain: <b {B}>korupsi, narkotika dan psikotropika, terorisme dan pendanaannya, perdagangan orang, penyelundupan manusia,</b> serta <b {B}>penipuan/penggelapan berbasis teknologi informasi</b> atau yang merugikan masyarakat luas.</p>
<div class="box">Contoh: investasi bodong dan "saham bodong".</div>"""),
page(5,T,f"""<span class="tag">HAK PEMILIK &amp; PIHAK KETIGA</span>
<h2>Yang beriktikad baik <span class="hl">dilindungi.</span></h2>
<p>Para pihak diberi <b {B}>kesempatan berimbang</b> untuk mengajukan bukti dan mempertahankan haknya di persidangan.</p>
<div class="box">Aset yang dirampas dikelola badan khusus yang diawasi lembaga independen. Perampasan aset tidak menghapus tanggung jawab pidana pelaku.</div>"""),
page(6,T,f"""<span class="tag">LANGKAH PRAKTIS</span>
<h2>Supaya harta Anda <span class="hl">aman.</span></h2>
<ul>
<li data-i="01"><b>Simpan bukti asal-usul</b>: akta, kuitansi, mutasi rekening.</li>
<li data-i="02"><b>Cek penjual</b> sebelum membeli tanah, mobil, atau barang mahal.</li>
<li data-i="03"><b>Jangan pinjamkan nama</b> atau rekening untuk harta orang lain.</li>
<li data-i="04">Aset ikut terseret? <b>Segera ke advokat/LBH.</b></li>
</ul>"""),
page(7,T,"""<div class="scale">§</div><span class="tag">INTINYA</span>
<h1 style="font-size:84px">Kejar asetnya,<br><span class="hl">lindungi yang jujur.</span></h1>
<p class="big" style="margin-top:56px">Menurut Anda, UU ini melegakan atau mengkhawatirkan? Tulis di komentar.</p>
<p style="font-size:24px;color:#6F788B;margin-top:48px">Informasi umum, bukan nasihat hukum untuk kasus tertentu.</p>""", swipe=False),
]
for i,h in enumerate(slides,1):
    f=os.path.join(OUT,f"s{i}.html"); open(f,"w").write(h)
    png=os.path.join(OUT,f"nger-tihukum-{D}-{i}.png")
    subprocess.run(["google-chrome","--headless=new","--no-sandbox","--disable-gpu","--hide-scrollbars","--allow-file-access-from-files",f"--screenshot={png}","--window-size=1080,1350","--virtual-time-budget=3000","file://"+f],check=True,capture_output=True)
    print(png)
