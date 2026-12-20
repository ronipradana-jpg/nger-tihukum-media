"""Pasang suara narasi + musik latar ke video Reels @nger.tihukum.

Pemakaian:
    python3 template/tambah_suara.py YYYY-MM-DD/nger-tihukum-YYYY-MM-DD.mp4 YYYY-MM-DD/narasi.mp3 [YYYY-MM-DD]

- Suara narasi dinormalkan ke sekitar -15 LUFS dan dimulai 0,3 dtk setelah video mulai.
- Musik dipilih bergiliran dari musik/ (sama seperti tambah_musik.py), dipelankan,
  dan otomatis "mengecil" (ducking) setiap kali narasi berbicara, supaya suara jelas.
- Panjang hasil = panjang video. Jika narasi lebih panjang dari video, skrip berhenti
  dengan galat: render ulang video agar minimal narasi + 1 dtk.
- Video tidak di-encode ulang (copy); file video ditimpa.
"""
import datetime as dt
import glob
import json
import os
import subprocess
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
JEDA = 0.3  # detik sebelum narasi mulai


def durasi(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", path],
                         capture_output=True, text=True, check=True).stdout
    return float(json.loads(out)["format"]["duration"])


def main():
    video = os.path.abspath(sys.argv[1])
    narasi = os.path.abspath(sys.argv[2])
    tanggal = sys.argv[3] if len(sys.argv) > 3 else os.path.basename(os.path.dirname(video))
    lagu = sorted(glob.glob(os.path.join(ROOT, "musik", "musik-*.m4a")))
    if not lagu:
        sys.exit("Folder musik/ kosong")
    hari = (dt.date.fromisoformat(tanggal) - dt.date(1970, 1, 1)).days
    pilih = lagu[hari % len(lagu)]
    dv, dn = durasi(video), durasi(narasi)
    if dn + JEDA > dv:
        sys.exit(f"Narasi {dn:.1f} dtk lebih panjang dari video {dv:.1f} dtk: render ulang video minimal {dn + JEDA + 1:.1f} dtk")
    ms = int(JEDA * 1000)
    fc = (
        f"[1:a]aresample=44100,loudnorm=I=-15:TP=-1.5:LRA=11,adelay={ms}|{ms},apad,atrim=0:{dv:.3f},"
        f"asplit=2[vo][key];"
        f"[2:a]aresample=44100,atrim=0:{dv:.3f},asetpts=N/SR/TB,loudnorm=I=-16:TP=-1.5:LRA=11,volume=-9dB,"
        f"afade=t=in:d=0.8,afade=t=out:st={max(dv - 2, 0):.3f}:d=2[mus];"
        f"[mus][key]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[duck];"
        f"[vo][duck]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.89[out]"
    )
    tmp = video + ".tmp.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", video, "-i", narasi,
                    "-stream_loop", "-1", "-i", pilih, "-filter_complex", fc,
                    "-map", "0:v:0", "-map", "[out]", "-c:v", "copy",
                    "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
                    "-t", f"{dv:.3f}", "-movflags", "+faststart", tmp], check=True)
    os.replace(tmp, video)
    print(f"Suara: {os.path.basename(narasi)} ({dn:.1f} dtk) + musik {os.path.basename(pilih)} -> "
          f"{os.path.relpath(video, ROOT)} ({dv:.1f} dtk)")


if __name__ == "__main__":
    main()
