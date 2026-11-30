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
D="2026-12-05"
B='style="font-family:IS;color:#F3EFE6"'
Y='style="font-family:IS;color:#F5B700"'
slides = [
page(1,T,"""<div class="scale">§</div><span class="tag">KUPAS KASUS VIRAL</span>
<h1 style="font-size:96px">Pelaku<br>pengeroyokan<br><span class="hl">masih anak.<br>Dihukum apa?</span></h1>
<p>Belajar dari kasus pengeroyokan pelajar yang sedang ramai.</p>"""),
page(2,T,f"""<span class="tag">YANG SEDANG RAMAI</span>
<h2>Seorang pelajar <span class="hl">meninggal</span> setelah dikeroyok.</h2>
<p>Akhir November 2026, polisi menetapkan beberapa remaja sebagai <b {B}>Anak Berkonflik dengan Hukum.</b> Proses hukumnya masih berjalan.</p>
<div class="box">Turut berduka untuk korban dan keluarga.</div>"""),
page(3,T,f"""<span class="tag">JAWABAN SINGKAT</span>
<h2>Anak 12–18 tahun <span class="hl">bisa diproses pidana.</span></h2>
<p>Prosesnya lewat UU 11/2012 tentang Sistem Peradilan Pidana Anak (SPPA), dengan aturan yang berbeda dari orang dewasa.</p>
<div class="box">Kekerasan terhadap anak yang menyebabkan kematian diancam <b {Y}>maks. 15 tahun</b> (UU Perlindungan Anak Pasal 76C jo 80 ayat 3).</div>"""),
page(4,T,f"""<span class="tag">ATURAN KHUSUS ANAK</span>
<h2>Apa bedanya <span class="hl">dengan dewasa?</span></h2>
<div style="margin-top:30px">
<div class="law"><span class="k">Diversi</span><span class="v">Hanya untuk ancaman di bawah 7 tahun. Kasus berat seperti ini tidak bisa (Pasal 7).</span></div>
<div class="law"><span class="k">Penahanan</span><span class="v">Boleh untuk anak min. 14 tahun dengan ancaman 7 tahun ke atas (Pasal 32).</span></div>
<div class="law"><span class="k">Hukuman</span><span class="v">Maks. setengah ancaman pidana orang dewasa (Pasal 81).</span></div>
</div>"""),
page(5,T,f"""<span class="tag">YANG SERING DILANGGAR</span>
<h2>Jangan sebar <span class="hl">identitas anak.</span></h2>
<p>Pasal 19 UU SPPA: identitas anak pelaku, korban, dan saksi <b {B}>wajib dirahasiakan</b>, termasuk nama, wajah, alamat, dan nama orang tua.</p>
<div class="box">Menyebarkannya diancam <b {Y}>penjara maks. 5 tahun</b> (Pasal 97). Berlaku juga untuk akun media sosial.</div>"""),
page(6,T,f"""<span class="tag">LANGKAH PRAKTIS</span>
<h2>Jika anak Anda <span class="hl">jadi korban.</span></h2>
<ul>
<li data-i="01"><b>Utamakan keselamatan</b> dan pemeriksaan medis.</li>
<li data-i="02"><b>Simpan bukti:</b> foto luka, chat, rekaman, saksi.</li>
<li data-i="03"><b>Lapor ke sekolah</b> dan unit PPA kepolisian.</li>
<li data-i="04"><b>Minta pendampingan</b> UPTD PPA atau lembaga bantuan hukum.</li>
</ul>"""),
page(7,T,"""<div class="scale">§</div><span class="tag">INTINYA</span>
<h1 style="font-size:88px">Kawal kasusnya,<br><span class="hl">bukan sebar<br>identitasnya.</span></h1>
<p class="big" style="margin-top:56px">Simpan &amp; bagikan ke orang tua dan guru.<br>Ada pertanyaan? Tulis di komentar.</p>
<p style="font-size:24px;color:#6F788B;margin-top:48px">Informasi umum, bukan nasihat hukum untuk kasus tertentu.</p>""", swipe=False),
]
for i,h in enumerate(slides,1):
    f=os.path.join(OUT,f"s{i}.html"); open(f,"w").write(h)
    png=os.path.join(OUT,f"nger-tihukum-{D}-{i}.png")
    subprocess.run(["google-chrome","--headless=new","--no-sandbox","--disable-gpu","--hide-scrollbars","--allow-file-access-from-files",f"--screenshot={png}","--window-size=1080,1350","--virtual-time-budget=3000","file://"+f],check=True,capture_output=True)
    print(png)
