"""Pembuat musik latar orisinal untuk Reels @nger.tihukum.

Semua bunyi disintesis dari nol (tanpa sampel atau lagu orang lain),
jadi bebas klaim hak cipta. Hasil: musik/musik-01.m4a .. musik-05.m4a,
masing-masing 48 detik, bisa diulang (loop) dan dipotong sesuai durasi video.

Jalankan: python3 template/musik_gen.py
"""
import os
import subprocess
import numpy as np
from scipy.signal import butter, lfilter

SR = 44100
OUT = os.path.join(os.path.dirname(__file__), "..", "musik")

NOTE = {n: i for i, n in enumerate(["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"])}


def hz(name, octave):
    return 440.0 * 2 ** ((NOTE[name] + 12 * (octave + 1) - 69) / 12)


def chord(root, kind, octave=3):
    steps = {"maj": [0, 4, 7, 11], "min": [0, 3, 7, 10], "sus": [0, 5, 7, 14]}[kind]
    base = NOTE[root] + 12 * (octave + 1)
    return [440.0 * 2 ** ((base + s - 69) / 12) for s in steps]


def lp(x, f, order=2):
    b, a = butter(order, f / (SR / 2), "low")
    return lfilter(b, a, x)


def hp(x, f, order=2):
    b, a = butter(order, f / (SR / 2), "high")
    return lfilter(b, a, x)


def env(n, a, r):
    e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    e[:na] = np.linspace(0, 1, na)
    e[-nr:] = np.linspace(1, 0, nr)
    return e


def pad(freqs, dur):
    t = np.arange(int(dur * SR)) / SR
    x = sum(np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.003 * t)
            + 0.25 * np.sin(2 * np.pi * f * 2 * t) for f in freqs)
    x = lp(x, 1400)
    return x * env(len(t), 0.6, 0.8) / len(freqs)


def pluck(f, dur=0.9):
    t = np.arange(int(dur * SR)) / SR
    x = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t)
         + 0.12 * np.sin(2 * np.pi * 3 * f * t))
    return x * np.exp(-t * 5.5) * env(len(t), 0.004, 0.05)


def kick():
    t = np.arange(int(0.35 * SR)) / SR
    f = 110 * np.exp(-t * 18) + 45
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def hat(rng):
    n = int(0.06 * SR)
    return hp(rng.standard_normal(n), 7000) * np.exp(-np.arange(n) / SR * 70)


def add(buf, x, start):
    i = int(start * SR)
    j = min(len(buf), i + len(x))
    if i < len(buf):
        buf[i:j] += x[: j - i]


def reverb(x, rng):
    ir_n = int(1.6 * SR)
    ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / SR * 3.2)
    ir = lp(ir, 3000)
    wet = np.convolve(x, ir)[: len(x)]
    wet /= np.max(np.abs(wet)) + 1e-9
    return x + 0.22 * wet * np.max(np.abs(x))


def track(seed, bpm, prog, arp_pattern):
    rng = np.random.default_rng(seed)
    beat = 60 / bpm
    bar = 4 * beat
    n_bars = int(round(48 / bar))
    dur = n_bars * bar
    pads = np.zeros(int(dur * SR) + SR)
    arp = np.zeros_like(pads)
    bass = np.zeros_like(pads)
    drums = np.zeros_like(pads)
    for b in range(n_bars):
        root, kind = prog[b % len(prog)]
        cf = chord(root, kind, 3)
        add(pads, pad(cf, bar + 0.4), b * bar)
        bf = hz(root, 2)
        tb = np.arange(int(bar * SR)) / SR
        add(bass, lp(np.sin(2 * np.pi * bf * tb) * env(len(tb), 0.02, 0.3), 300), b * bar)
        hi = [f * 2 for f in cf]
        for k, step in enumerate(arp_pattern):
            if step is None:
                continue
            add(arp, pluck(hi[step % len(hi)]), b * bar + k * beat / 2)
        if b >= 2:  # drum masuk setelah intro 2 bar
            for k in range(4):
                if k in (0, 2):
                    add(drums, kick() * 0.9, b * bar + k * beat)
                add(drums, hat(rng) * 0.12, b * bar + k * beat + beat / 2)
    mix = 0.55 * pads + 0.35 * arp + 0.45 * bass + 0.5 * drums
    mix = reverb(mix[: int(dur * SR)], rng)
    mix = hp(mix, 35)
    mix /= np.max(np.abs(mix)) + 1e-9
    mix *= 0.7
    fade = int(0.5 * SR)
    mix[:fade] *= np.linspace(0, 1, fade)
    mix[-fade:] *= np.linspace(1, 0, fade)
    return mix


TRACKS = [
    # (nama, seed, bpm, progresi akor, pola arpeggio per setengah ketuk)
    ("musik-01", 11, 88, [("A", "min"), ("F", "maj"), ("C", "maj"), ("G", "maj")], [0, 2, 1, 3, 2, None, 1, 2]),
    ("musik-02", 22, 92, [("C", "maj"), ("A", "min"), ("F", "maj"), ("G", "sus")], [0, 1, 2, 3, 2, 1, None, 2]),
    ("musik-03", 33, 84, [("D", "min"), ("A#", "maj"), ("F", "maj"), ("C", "maj")], [0, None, 2, 1, 3, None, 2, 1]),
    ("musik-04", 44, 96, [("E", "min"), ("C", "maj"), ("G", "maj"), ("D", "maj")], [0, 2, 3, 2, 1, 2, 3, None]),
    ("musik-05", 55, 80, [("F", "maj"), ("D", "min"), ("A#", "maj"), ("C", "sus")], [0, 1, None, 2, 3, None, 1, 2]),
]

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for name, seed, bpm, prog, pat in TRACKS:
        x = track(seed, bpm, prog, pat)
        st = np.stack([x, np.roll(x, int(0.012 * SR))], axis=1)  # stereo lebar sedikit
        pcm = (st * 32767).astype(np.int16).tobytes()
        path = os.path.join(OUT, f"{name}.m4a")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "2",
                        "-i", "-", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", path],
                       input=pcm, check=True)
        print(path, round(len(x) / SR, 1), "dtk")
