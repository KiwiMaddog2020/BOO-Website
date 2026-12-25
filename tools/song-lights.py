#!/usr/bin/env python3
"""Works out the light cues for one song, so the site can move with it.

    python3 tools/song-lights.py "Music/NEW SONG.mp3" Music/Lights/new-song.bin

Needs ffmpeg, numpy and scipy (pip install numpy scipy). It is only run by hand when a song
is added; the site itself has no build step and never runs this.

The result is 20 readings a second, three bytes each (0 to 255):
    1. kick   jumps on every kick drum or bass hit, then falls away
    2. level  how full the band is playing
    3. shimmer  jumps on cymbals and hi-hats
"""
import subprocess
import sys

import numpy as np
from scipy.signal import butter, sosfilt

if len(sys.argv) != 3:
    sys.exit(__doc__)
SRC, OUT = sys.argv[1:3]
SR, FPS = 22050, 20

pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', SRC, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                     capture_output=True, check=True).stdout
x = np.frombuffer(pcm, np.float32)
n = int(len(x) / SR * FPS)


def loudness(lo, hi):
    """How loud one band of the song is, 20 times a second."""
    y = sosfilt(butter(3, [lo, hi], 'band', fs=SR, output='sos'), x) ** 2
    hop = SR / FPS
    total = np.concatenate([[0], np.cumsum(y)])
    a = np.clip((np.arange(n) * hop - hop * .35).astype(int), 0, len(y))
    b = np.clip((np.arange(n) * hop + hop * .65).astype(int), 0, len(y))
    return np.sqrt(np.maximum((total[b] - total[a]) / np.maximum(b - a, 1), 0))


def around(v, seconds, how='average'):
    """What the song is doing in the seconds either side of each reading."""
    k = int(seconds * FPS) | 1
    w = np.lib.stride_tricks.sliding_window_view(np.pad(v, k // 2, 'edge'), k)
    return w.mean(1) if how == 'average' else np.percentile(w, 95, axis=1)


def hits(v, hold):
    """How far each hit stands out from what surrounds it, followed by a quick fall."""
    up = np.maximum(0, v - around(v, .9))
    ref = np.maximum(around(up, 9, 'peak'), np.percentile(up, 95) * .35)
    out, h = np.zeros(n), 0.
    for i, p in enumerate(np.clip(up / ref, 0, 1.15)):
        h = max(p, h * hold)
        out[i] = h
    return np.clip(out, 0, 1)


low, middle, high = loudness(35, 130), loudness(180, 3500), loudness(5000, 10000)
level = np.clip(around(middle, .6) / np.percentile(middle, 97), 0, 1) ** .8
playing = np.clip(level * 2.2, 0, 1)      # hits only count while the band is actually playing
cues = np.stack([hits(low, .60) * playing, level, hits(high, .50) * playing], 1)
cues = (np.clip(cues, 0, 1) * 255).round().astype(np.uint8)
cues.tofile(OUT)

kicks = (np.diff((cues[:, 0] > 150).astype(int)) == 1).sum()
print(f'{OUT}: {n / FPS:.0f} seconds, {cues.size // 1024} KB, about {kicks / (n / FPS / 60):.0f} kicks a minute')
