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
D="2026-11-29"
B='style="font-family:IS;color:#F3EFE6"'
Y='style="font-family:IS;color:#F5B700"'
slides = [
page(1,T,"""<div class="scale">§</div><span class="tag">PASAL HARI INI</span>
<h1 style="font-size:96px">Kritik di medsos,<br><span class="hl">bisa kena pasal<br>pencemaran<br>nama baik?</span></h1>
<p>KUHP baru berlaku sejak 2 Januari 2026. Begini aturannya.</p>"""),
page(2,T,f"""<span class="tag">JAWABAN SINGKAT</span>
<h2>Kritik boleh. <span class="hl">Menuduh untuk mempermalukan,</span> bisa dipidana.</h2>
<p>Pasal 433 UU 1/2023 (KUHP baru) mengatur pencemaran: <b {B}>menyerang kehormatan atau nama baik orang lain dengan menuduhkan suatu hal</b>, supaya diketahui umum.</p>
<div class="box">Yang dituduhkan tidak harus berupa tindak pidana. Menuduh seseorang "tukang ngutang tak mau bayar" pun bisa masuk.</div>"""),
page(3,T,f"""<span class="tag">ISI PASAL 433</span>
<h2>Tiga hal yang <span class="hl">perlu diingat.</span></h2>
<div style="margin-top:40px">
<div class="law"><span class="k">Lisan</span><span class="v">Penjara maks. 9 bulan atau denda maks. kategori II (Rp10 juta)</span></div>
<div class="law"><span class="k">Tertulis</span><span class="v">Tulisan atau gambar yang disiarkan atau dipertunjukkan: penjara maks. 1 tahun 6 bulan atau denda maks. kategori III (Rp50 juta)</span></div>
<div class="law"><span class="k">Tidak dipidana</span><span class="v">Jika untuk kepentingan umum atau karena terpaksa membela diri</span></div>
</div>"""),
page(4,T,f"""<span class="tag">YANG SERING DISALAHPAHAMI</span>
<h2>Tidak semua orang <span class="hl">bisa melapor.</span></h2>
<ul style="margin-top:24px;font-size:0">
<li style="font-size:36px;padding-top:20px;padding-bottom:20px" data-i="01"><b>Delik aduan.</b> Hanya diproses jika korban sendiri mengadu (Pasal 440).</li>
<li style="font-size:36px;padding-top:20px;padding-bottom:20px" data-i="02"><b>Objeknya orang perseorangan,</b> bukan lembaga pemerintah atau sekelompok orang.</li>
<li style="font-size:36px;padding-top:20px;padding-bottom:20px" data-i="03"><b>Lewat UU ITE pun sama:</b> Putusan MK 2025 menegaskan lembaga pemerintah tidak bisa melapor pencemaran.</li>
<li style="font-size:36px;padding-top:20px;padding-bottom:20px" data-i="04"><b>Pejabat yang sedang bertugas</b> sah: ancaman pidananya bisa ditambah sepertiga.</li>
</ul>"""),
page(5,T,f"""<span class="tag">BEDANYA DI MANA?</span>
<h2>Kritik <span class="hl">vs</span> pencemaran.</h2>
<div style="margin-top:40px">
<div class="law"><span class="k">Kritik</span><span class="v">Menilai kebijakan, kinerja, atau layanan. Berdasar fakta dan untuk kepentingan umum.</span></div>
<div class="law"><span class="k">Pencemaran</span><span class="v">Menuduh orang tertentu melakukan sesuatu yang merusak nama baiknya, agar diketahui banyak orang.</span></div>
</div>
<div class="box">"Pelayanan kantor ini lambat, saya antre 5 jam" itu kritik. "Si A pasti korupsi" tanpa bukti, <b {Y}>itu berisiko.</b></div>"""),
page(6,T,f"""<span class="tag">LANGKAH PRAKTIS</span>
<h2>Sebelum unggah, <span class="hl">cek ini.</span></h2>
<ul>
<li data-i="01"><b>Cek fakta dan sumbernya.</b> Jangan asal teruskan.</li>
<li data-i="02"><b>Kritik perbuatannya,</b> bukan menyerang pribadi orangnya.</li>
<li data-i="03"><b>Hindari tuduhan tanpa bukti,</b> apalagi menyebut nama.</li>
<li data-i="04"><b>Kalau Anda yang dirugikan:</b> simpan bukti (tangkapan layar, tautan, tanggal), lalu pilih jalur damai atau buat pengaduan.</li>
</ul>"""),
page(7,T,"""<div class="scale">§</div><span class="tag">INTINYA</span>
<h1 style="font-size:88px">Kritik itu hak.<br><span class="hl">Tuduhan butuh<br>bukti.</span></h1>
<p class="big" style="margin-top:56px">Simpan & kirim ke yang butuh.<br>Ada pertanyaan hukum? Tulis di komentar.</p>
<p style="font-size:24px;color:#6F788B;margin-top:48px">Informasi umum, bukan nasihat hukum untuk kasus tertentu.</p>""", swipe=False),
]
for i,h in enumerate(slides,1):
    f=os.path.join(OUT,f"s{i}.html"); open(f,"w").write(h)
    png=os.path.join(OUT,f"nger-tihukum-{D}-{i}.png")
    subprocess.run(["google-chrome","--headless=new","--no-sandbox","--disable-gpu","--hide-scrollbars","--allow-file-access-from-files",f"--screenshot={png}","--window-size=1080,1350","--virtual-time-budget=3000","file://"+f],check=True,capture_output=True)
    print(png)
