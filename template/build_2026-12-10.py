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
D="2026-12-10"
B='style="font-family:IS;color:#F3EFE6"'
slides = [
page(1,T,"""<div class="scale">§</div><span class="tag">TANYA HUKUM</span>
<h1 style="font-size:96px">Teman pinjam uang <span class="hl">tak kunjung bayar.</span> Bisa dipolisikan?</h1>
<p>Jawabannya tidak selalu "bisa". Ini bedanya.</p>"""),
page(2,T,f"""<span class="tag">JAWABAN SINGKAT</span>
<h2>Pada dasarnya <span class="hl">ini urusan perdata,</span> bukan pidana.</h2>
<p>Utang yang tidak dibayar adalah <b {B}>ingkar janji (wanprestasi)</b>. Jalurnya menagih dan menggugat, bukan memenjarakan.</p>
<div class="box">Pasal 19 ayat (2) UU 39/1999 tentang HAM: tidak seorang pun boleh dipidana penjara atau kurungan karena <b {B}>tidak mampu</b> memenuhi kewajiban dalam perjanjian utang piutang.</div>"""),
page(3,T,f"""<span class="tag">KAPAN JADI PIDANA?</span>
<h2>Kalau sejak awal <span class="hl">ada tipu daya.</span></h2>
<ul>
<li data-i="01">Meminjam dengan <b>nama atau jabatan palsu</b></li>
<li data-i="02">Memakai <b>tipu muslihat atau rangkaian kebohongan</b> agar Anda menyerahkan uang</li>
<li data-i="03">Uang titipan untuk keperluan tertentu <b>dipakai sendiri</b></li>
</ul>
<p style="font-size:34px">Itu bisa masuk <b {B}>penipuan</b> atau <b {B}>penggelapan</b> menurut KUHP. Sekadar telat atau tak mampu bayar, bukan.</p>"""),
page(4,T,f"""<span class="tag">JALUR PERDATA</span>
<h2>Ada jalur <span class="hl">cepat dan murah.</span></h2>
<p>Utang piutang diatur KUHPerdata (Pasal 1754 tentang pinjam-meminjam). Peminjam wajib mengembalikan.</p>
<div class="box"><b {B}>Gugatan sederhana</b> (Perma 4/2019): untuk ingkar janji dengan nilai gugatan materiil <b {B}>paling banyak Rp500 juta</b>, diperiksa hakim tunggal, boleh tanpa pengacara. Para pihak harus berada di wilayah hukum pengadilan yang sama.</div>"""),
page(5,T,f"""<span class="tag">LANGKAH PRAKTIS</span>
<h2>Sebelum menggugat, <span class="hl">lakukan ini.</span></h2>
<ul>
<li data-i="01"><b>Kumpulkan bukti</b>: transfer, chat, kuitansi, saksi.</li>
<li data-i="02"><b>Tagih tertulis</b> (somasi) dengan tenggat jelas.</li>
<li data-i="03"><b>Tawarkan cicilan</b> dan tuangkan dalam surat bermeterai.</li>
<li data-i="04">Tetap macet? <b>Gugatan sederhana</b> atau konsultasi ke LBH.</li>
</ul>"""),
page(6,T,f"""<span class="tag">JANGAN LAKUKAN</span>
<h2>Menagih boleh, <span class="hl">mempermalukan jangan.</span></h2>
<p>Hindari mengancam, menyita barang sendiri, atau menyebar data dan aib peminjam di media sosial.</p>
<div class="box">Cara menagih yang keliru bisa membuat <b {B}>Anda</b> yang berbalik dilaporkan.</div>"""),
page(7,T,"""<div class="scale">§</div><span class="tag">INTINYA</span>
<h1 style="font-size:84px">Utang ditagih,<br><span class="hl">bukan dipenjara.</span></h1>
<p class="big" style="margin-top:56px">Pernah meminjamkan uang yang tak kembali? Ceritakan di komentar.</p>
<p style="font-size:24px;color:#6F788B;margin-top:48px">Informasi umum, bukan nasihat hukum untuk kasus tertentu.</p>""", swipe=False),
]
for i,h in enumerate(slides,1):
    f=os.path.join(OUT,f"s{i}.html"); open(f,"w").write(h)
    png=os.path.join(OUT,f"nger-tihukum-{D}-{i}.png")
    subprocess.run(["google-chrome","--headless=new","--no-sandbox","--disable-gpu","--hide-scrollbars","--allow-file-access-from-files",f"--screenshot={png}","--window-size=1080,1350","--virtual-time-budget=3000","file://"+f],check=True,capture_output=True)
    print(png)
