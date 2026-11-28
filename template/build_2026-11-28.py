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
.scale{position:absolute;right:-60px;bottom:120px;font-family:PX;font-size:520px;color:#1A1F2B;line-height:1}
"""
def page(n, total, body, swipe=True):
    s = '<span class="swipe">Geser →</span>' if swipe else '<span></span>'
    return f"""<html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="wrap">
<div class="top"><span class="brand">@nger.tihukum</span><span>{n}/{total}</span></div>{body}</div>
<div class="foot"><span>Literasi hukum, bahasa sehari-hari</span>{s}</div></body></html>"""
T=7
slides = [
page(1,T,"""<div class="scale">§</div><span class="tag">TANYA HUKUM</span>
<h1>Ditagih<br>pinjol ilegal.<br><span class="hl">Wajib bayar<br>nggak?</span></h1>
<p>Banyak yang bilang "nggak usah, kan ilegal". Benarkah?</p>"""),
page(2,T,"""<span class="tag">JAWABAN SINGKAT</span>
<h2>Utangnya <span class="hl">tetap wajib</span> dikembalikan.</h2>
<p>Pinjam uang adalah hubungan utang-piutang (Pasal 1754 KUHPerdata). Status "ilegal" berarti pinjolnya <b style="font-family:IS;color:#F3EFE6">tidak berizin OJK</b>, bukan berarti utang Anda otomatis hapus.</p>
<div class="box">Yang wajib dikembalikan: <b style="font-family:IS;color:#F5B700">uang yang benar-benar Anda terima.</b> Bunga dan denda yang tidak wajar bisa dipersoalkan.</div>"""),
page(3,T,"""<span class="tag">TAPI INGAT</span>
<h2>Penagih juga <span class="hl">terikat hukum.</span></h2>
<p>Cara menagih seperti ini melanggar aturan:</p>
<ul>
<li data-i="✕">Mengancam atau mengintimidasi</li>
<li data-i="✕">Memaki, menghina, atau memakai unsur SARA</li>
<li data-i="✕">Menyebar data dan foto pribadi Anda</li>
<li data-i="✕">Meneror teman dan keluarga di kontak HP</li>
<li data-i="✕">Menagih lewat dari pukul 20.00</li>
</ul>"""),
page(4,T,"""<span class="tag">JERAT HUKUMNYA</span>
<h2>Penagih kasar bisa <span class="hl">dipidana.</span></h2>
<div style="margin-top:40px">
<div class="law"><span class="k">KUHP</span><span class="v">Pemerasan dan pengancaman</span></div>
<div class="law"><span class="k">UU ITE</span><span class="v">Ancaman atau menakut-nakuti lewat chat dan telepon</span></div>
<div class="law"><span class="k">UU PDP</span><span class="v">Menyebarkan data pribadi tanpa hak</span></div>
<div class="law"><span class="k">UU P2SK</span><span class="v">Menjalankan usaha pinjaman tanpa izin OJK</span></div>
</div>"""),
page(5,T,"""<span class="tag">SUDAH TERLANJUR?</span>
<h2>Lakukan <span class="hl">ini.</span></h2>
<ul>
<li data-i="01"><b>Jangan gali lubang.</b> Tidak pinjam di pinjol lain untuk menutup utang.</li>
<li data-i="02"><b>Bayar pokoknya</b> lewat kanal yang jelas. Jangan transfer ke rekening pribadi penagih yang tak bisa dicek.</li>
<li data-i="03"><b>Simpan bukti:</b> tangkapan layar ancaman, nomor, dan waktu.</li>
<li data-i="04"><b>Laporkan</b> (lihat slide berikut).</li>
</ul>"""),
page(6,T,"""<span class="tag">LAPOR KE SINI</span>
<h2>Anda <span class="hl">tidak sendiri.</span></h2>
<div style="margin-top:40px">
<div class="law"><span class="k">OJK</span><span class="v">Telepon 157<br>konsumen@ojk.go.id</span></div>
<div class="law"><span class="k">Satgas PASTI</span><span class="v">waspadainvestasi@ojk.go.id<br>agar aplikasinya diblokir</span></div>
<div class="law"><span class="k">Polisi</span><span class="v">Jika ada ancaman atau data Anda disebar</span></div>
</div>
<div class="box">Sebelum pinjam: pastikan pinjolnya <b style="font-family:IS;color:#F5B700">terdaftar dan berizin OJK</b>.</div>"""),
page(7,T,"""<div class="scale">§</div><span class="tag">INTINYA</span>
<h1 style="font-size:88px">Utang tetap<br>dibayar.<br><span class="hl">Teror tetap<br>dilawan.</span></h1>
<p class="big" style="margin-top:56px">Simpan & kirim ke yang butuh.<br>Ada pertanyaan hukum? Tulis di komentar.</p>
<p style="font-size:24px;color:#6F788B;margin-top:48px">Informasi umum, bukan nasihat hukum untuk kasus tertentu.</p>""", swipe=False),
]
for i,h in enumerate(slides,1):
    f=os.path.join(OUT,f"s{i}.html"); open(f,"w").write(h)
    png=os.path.join(OUT,f"nger-tihukum-2026-11-28-{i}.png")
    subprocess.run(["google-chrome","--headless=new","--no-sandbox","--disable-gpu","--hide-scrollbars","--allow-file-access-from-files",f"--screenshot={png}","--window-size=1080,1350","--virtual-time-budget=3000","file://"+f],check=True,capture_output=True)
    print(png)
