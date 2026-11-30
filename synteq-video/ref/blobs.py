import cv2, numpy as np, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'frames')
def load(f, d=D):
    im = cv2.imread(os.path.join(d, f'{f:04d}.jpg'))
    if im is None: im = cv2.imread(os.path.join(d, f'{f:04d}.png'))
    return im
def blobs(im, roi=None, thr=60, dil=(0,0), mina=8, bg=None):
    """returns list of dict(x,y,w,h,cx,cy,rgb,area) in full-frame coords"""
    X, Y = 0, 0
    if roi: X, Y, W, H = roi; im = im[Y:Y+H, X:X+W]
    a = im.astype(int)
    if bg is None:
        border = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]); bg = np.median(border, axis=0)
    else: bg = np.array(bg[::-1])
    diff = np.abs(a - bg).sum(axis=2)
    m = (diff > thr).astype(np.uint8)
    m2 = cv2.dilate(m, np.ones((max(1, dil[1]), max(1, dil[0])), np.uint8)) if (dil[0] or dil[1]) else m
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m2, 8)
    out = []
    for i in range(1, n):
        if stats[i][4] < mina: continue
        sel = (lab == i) & (m > 0); ys, xs = np.where(sel)
        if len(xs) < mina: continue
        x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
        px = a[sel]; dd = diff[sel]; c = px[dd >= np.percentile(dd, 70)].mean(axis=0)
        out.append(dict(x=int(x0+X), y=int(y0+Y), w=int(x1-x0+1), h=int(y1-y0+1), cx=float((x0+x1)/2+X+.5), cy=float((y0+y1)/2+Y+.5),
                        rgb=(int(c[2]), int(c[1]), int(c[0])), area=int(len(xs))))
    return sorted(out, key=lambda b: (b['x'], b['y']))
def is_gray(b, tol=14): r, g, bl = b['rgb']; return max(r, g, bl) - min(r, g, bl) <= tol
def hexc(b): return '#%02x%02x%02x' % b['rgb']
