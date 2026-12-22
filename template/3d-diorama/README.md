# Template video harian nger.tihukum: diorama kertas lipat 3D

Format resmi mulai 24 Des 2026 (perintah Pak Roni 22 Des). Contoh jadi: `video/2026-12-23-batu-siallagan/`.
Cara kerja mesin, satuan, tokoh, dan aturan gambar sama dengan `template/3d/README.md`. Baca itu juga. Bedanya ada di bawah.

- Dua contoh: `episode.js` (sejarah hukum, rumah bolon, sidang batu) dan `contoh-modern-episode.js` (topik modern: kantor, meja, dokumen). Pilih yang paling dekat, lalu tulis adegan baru.
- `prasasti(tulisan, x)`: batu bertulisan di lapisan tanah. WAJIB satu batu per adegan, 1-3 kata, sebagai judul adegan (contoh: GANTI 4 KALI). Muncul lewat `sebelum()` seperti di `episode.js`. Jangan dipakai bersamaan dengan `papanTanah`.
- Teks narasi ada di y=1465. Garis tanah harus berada di sekitar 57-60% tinggi layar supaya batu tidak tertutup teks: pakai jarak kamera 12-16 dan titik pandang y sekitar -0,1 sampai -0,6.
- Dasar hukum: `hukum:{teks,dari,sampai}`. Untuk sejarah hukum boleh `hukum:null`, sumber ditulis di caption.
- Tokoh tambahan: `caping`, `kain` (ikat kepala), `ulos`, `sarung`, `kumis`, `pith` (helm kolonial), `polos`.
- Pemandu tetap nger.tihukum (peci hitam, kacamata, jas biru, dasi kuning) untuk semua topik modern:
  `person({shirt:0xf5f3ea,jacket:0x1c3f7a,peci:1,glasses:1,shoe:0x5b3a22})`. Untuk sejarah hukum, tokoh menyesuaikan zaman dan daerah.
- Latar: danau dan bukit sudah tersedia. Bangun benda yang sesuai topik (sawah, kantor polisi, ruang sidang, gedung parlemen, rumah, warung). Tiap hari harus terlihat berbeda.
- Jangan meniru lambang negara, logo lembaga, wajah tokoh nyata, atau karya orang lain. Adegan kekerasan cukup dengan simbol, tanpa darah.
- `gabung.py` memberi nama `nger-tihukum-YYYY-MM-DD.mp4` (Instagram, YouTube) dan `-tiktok.mp4`.
