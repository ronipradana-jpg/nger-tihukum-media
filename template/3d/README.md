# Template video 3D nger.tihukum

Format resmi sejak 22 Des 2026 (perintah Pak Roni). Contoh jadi: `2026-12-23/` (beli tanah cuma pakai kuitansi).

| File | Isi |
|---|---|
| `mesin.js` | Dunia, tokoh, properti siap pakai, kamera, teks. Jangan diubah untuk konten harian. |
| `episode.js` | Isi episode: tokoh, properti, label, kamera, adegan. INI yang diganti setiap hari. |
| `efek.json` | Efek suara per adegan (`pop`, `thud`, `ding`, `buz`). |
| `waktu.py` | Narasi + transkrip menjadi `data.json` (waktu adegan dan teks per kata). |
| `render.py` | `--cek` untuk lembar periksa, atau render penuh. |
| `gabung.py` | Gambar + suara + musik + efek. Menghasilkan versi Instagram dan versi TikTok (< 9,5 MB). |

## Langkah

```
mkdir -p /home/claude/kerja && cp -r /home/claude/nger-tihukum-media/template/3d/. /home/claude/kerja/ && cd /home/claude/kerja && npm i
# tulis narasi.txt (satu baris = satu adegan), simpan narasi.mp3 dan words.json
python3 waktu.py narasi.txt narasi.mp3 words.json
# ganti isi episode.js dan efek.json
python3 render.py --cek            # Read cek.jpg, perbaiki, ulangi
python3 render.py bisu.mp4         # ±8 menit, jalankan di background
python3 gabung.py bisu.mp4 narasi.mp3 YYYY-MM-DD /home/claude/nger-tihukum-media/YYYY-MM-DD
```

## Dunia

- Satuan kira-kira meter. Tokoh setinggi ±2,4. Permukaan tanah y=0, sisi tanah terpotong di z=2,4 (`Z`), kamera melihat dari z positif.
- Tiga lokasi berumput: x=0 (lapangan), x=20 (`kantor(20,'NAMA')`), x=40 (`meja(40,'NAMA')`). Nama kantor dan meja bebas: POLSEK, PENGADILAN, BANK, KUA.
- `papanTanah(judul, merah, hijau)`: papan besar di bawah tanah yang bisa berbalik. Cocok untuk "status hukum" sebelum dan sesudah.
- `patokBatas()`, `kacaPembesar()`, `capStempel()`, `centang()`, `silang()`. Kertas apa pun: `paper(cv(lebar,tinggi,(g,w,h)=>{...}), w, h)`.
- Benda baru (motor, HP, uang, rumah) dirakit dari `add(induk, box(w,h,d), M(warna), x,y,z)`.

## Tokoh

`person({shirt, pants, jacket, tie, hair, skin, peci, glasses, cap, bun, fat, shoe})`. Tokoh utama selalu sama: peci hitam, kacamata, jas biru, dasi kuning (baris `hero`). Tokoh lain boleh diganti.
Gerak: `reset(P,t,fase)` dulu, lalu `walk(P,t)`, `arm(P,0|1,angkat,buka,siku)` (angkat -1.3 = ke depan, -2.7 = ke atas), `talk(P,t)`, `mood(P,1|-1)`, `hold(benda,P,tangan)`.

## Aturan gambar

- Tiap baris narasi = satu adegan dengan satu kejadian yang bisa dilihat. Jumlah `adegan` dan `K` harus sama dengan jumlah baris.
- Teks di y=1310 (atau 1400 lewat `teksBawah`). Jangan taruh tulisan penting di belakangnya.
- Label kuning maksimal 3 kata, maksimal 2 sekaligus, jangan menutupi wajah atau papan nama.
- Dasar hukum tampil lewat `hukum:{teks,dari,sampai}`.
- Jangan meniru tokoh, logo, lambang negara, atau tanda air milik pihak lain.
