"""Helpers for cutting clean plates out of the reference video (native 2682x1506 inner region -> 1920x1080)."""
import subprocess, numpy as np, cv2, os
BASE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(BASE, 'source.mp4')
W, H = 1920, 1080
def read_frames(f0, f1, w=W, h=H):
    """yield (frame_no, bgr) for frames f0..f1-1"""
    n = f1 - f0
    cmd = ['ffmpeg', '-v', 'error', '-ss', f'{f0/60:.5f}', '-i', SRC, '-frames:v', str(n),
           '-vf', f'crop=2682:1506:98:160,scale={w}:{h}:flags=lanczos:in_color_matrix=bt709:in_range=tv:out_range=pc,format=bgr24', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-']
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    for i in range(n):
        buf = p.stdout.read(w * h * 3)
        if len(buf) < w * h * 3: break
        yield f0 + i, np.frombuffer(buf, np.uint8).reshape(h, w, 3).copy()
    p.wait()
class Writer:
    def __init__(self, path, w=W, h=H, crf=13):
        self.p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{w}x{h}', '-r', '60', '-i', '-',
                                   '-vf', 'scale=in_range=pc:out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+bitexact,format=yuv420p', '-c:v', 'libx264', '-crf', str(crf), '-preset', 'slow', '-pix_fmt', 'yuv420p', '-g', '12',
                                   '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', path], stdin=subprocess.PIPE)
    def write(self, im): self.p.stdin.write(im.tobytes())
    def close(self): self.p.stdin.close(); self.p.wait()
def thin(samples, tol=0.35):
    """Ramer-Douglas-Peucker on [(f, v)] so linear playback stays within tol of every sample"""
    if len(samples) < 3: return list(samples)
    (f0, v0), (f1, v1) = samples[0], samples[-1]
    worst, wi = 0, None
    for i in range(1, len(samples) - 1):
        f, v = samples[i]; lin = v0 + (v1 - v0) * (f - f0) / (f1 - f0)
        if abs(v - lin) > worst: worst, wi = abs(v - lin), i
    if worst <= tol: return [samples[0], samples[-1]]
    return thin(samples[:wi + 1], tol)[:-1] + thin(samples[wi:], tol)
def js(samples, nd=1):
    return '[' + ', '.join(f'[{int(f)}, {round(v, nd):g}]' for f, v in samples) + ']'

def to709(rgb):
    """a colour read from a frame that was decoded with the BT.601 matrix -> what the BT.709 decode (what browsers show) gives"""
    r, g, b = [float(v) for v in rgb]
    y = 0.299 * r + 0.587 * g + 0.114 * b; cb = (b - y) / 1.772; cr = (r - y) / 1.402
    R = y + 1.5748 * cr; B = y + 1.8556 * cb; G = (y - 0.2126 * R - 0.0722 * B) / 0.7152
    return tuple(int(round(min(255, max(0, v)))) for v in (R, G, B))
