"""Shared helpers for measuring the reference video."""
import os, subprocess
import numpy as np
from PIL import Image
from io import BytesIO

FPS = 30000 / 1001
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "reference/source.mp4")

def frames(a, b, video=SRC, w=1920, h=1080):
    """Yield (n, HxWx3 uint8) for native frames a..b inclusive, decoded in one ffmpeg pass."""
    t = max(a / FPS - 0.001, 0)
    cmd = ["ffmpeg", "-v", "error", "-ss", f"{t:.5f}", "-i", video, "-frames:v", str(b - a + 1), "-vf", f"scale={w}:{h}",
           "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    size = w * h * 3
    for n in range(a, b + 1):
        buf = p.stdout.read(size)
        if len(buf) < size: break
        yield n, np.frombuffer(buf, np.uint8).reshape(h, w, 3)
    p.stdout.close(); p.wait()

def frame(n, video=SRC):
    return next(frames(n, n, video))[1]

def lum(a):
    return a[..., 0] * 0.2126 + a[..., 1] * 0.7152 + a[..., 2] * 0.0722

def hexc(c):
    return "#%02x%02x%02x" % tuple(int(round(float(v))) for v in c[:3])

def bbox(mask):
    ys, xs = np.where(mask)
    if len(xs) == 0: return None
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1
