#!/usr/bin/env python3
"""Contact sheets with frame labels.
usage: sheet.py <video> <out.jpg> <startFrame> <endFrame> [step=1] [cols=5] [tileW=400] [crop=x,y,w,h]
"""
import sys, cv2, numpy as np
video, out, a, b = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
step = int(sys.argv[5]) if len(sys.argv) > 5 else 1
cols = int(sys.argv[6]) if len(sys.argv) > 6 else 5
tw = int(sys.argv[7]) if len(sys.argv) > 7 else 400
crop = [int(v) for v in sys.argv[8].split(',')] if len(sys.argv) > 8 else None
cap = cv2.VideoCapture(video)
cap.set(cv2.CAP_PROP_POS_FRAMES, a)
tiles = []
n = a
while n <= b:
    ok, fr = cap.read()
    if not ok: break
    if (n - a) % step == 0:
        if crop:
            x, y, w, h = crop
            fr = fr[y:y+h, x:x+w]
        h, w = fr.shape[:2]
        th = round(tw * h / w)
        t = cv2.resize(fr, (tw, th), interpolation=cv2.INTER_AREA)
        cv2.rectangle(t, (0, 0), (58, 22), (0, 0, 0), -1)
        cv2.putText(t, str(n), (4, 17), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (255, 255, 255), 1, cv2.LINE_AA)
        tiles.append(t)
    n += 1
rows = (len(tiles) + cols - 1) // cols
th = tiles[0].shape[0]
pad = 3
sheet = np.full((rows * (th + pad) + pad, cols * (tw + pad) + pad, 3), 60, np.uint8)
for i, t in enumerate(tiles):
    r, c = divmod(i, cols)
    y, x = pad + r * (th + pad), pad + c * (tw + pad)
    sheet[y:y+th, x:x+tw] = t
cv2.imwrite(out, sheet, [cv2.IMWRITE_JPEG_QUALITY, 88])
print(out, sheet.shape, len(tiles))
