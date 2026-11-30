#!/usr/bin/env python3
"""lines.py <frame,frame,...> [minLen=160]  -- long straight hard edges of the shard shapes (LSD), text masked out.
angle: degrees from +x axis, y down, normalised to (-90, 90]. Also writes an annotated image per frame."""
import sys, cv2, numpy as np, math
frames = [int(v) for v in sys.argv[1].split(',')]
minlen = float(sys.argv[2]) if len(sys.argv) > 2 else 160
cap = cv2.VideoCapture('ref/source.mp4')
lsd = cv2.createLineSegmentDetector(cv2.LSD_REFINE_ADV)
for n in frames:
    cap.set(cv2.CAP_PROP_POS_FRAMES, n); ok, fr = cap.read()
    luma = cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY)
    # text is the only thing darker than the solid blue (luma ~120): paint it with the local blue so glyphs give no edges
    work = fr.copy()
    tmask = (luma < 104).astype(np.uint8)
    tmask = cv2.dilate(tmask, np.ones((7, 7), np.uint8))
    work = cv2.inpaint(work, tmask, 5, cv2.INPAINT_TELEA)
    g = cv2.cvtColor(work, cv2.COLOR_BGR2GRAY)
    segs = lsd.detect(g)[0]
    out = []
    if segs is not None:
        for x1, y1, x2, y2 in np.asarray(segs).reshape(-1, 4):
            L = math.hypot(x2 - x1, y2 - y1)
            if L < minlen: continue
            if max(x1, x2) < 560 or min(x1, x2) > 1400: continue
            ang = math.degrees(math.atan2(y2 - y1, x2 - x1))
            if ang <= -90: ang += 180
            if ang > 90: ang -= 180
            out.append((ang, L, x1, y1, x2, y2))
    out.sort()
    print(f'--- frame {n}: {len(out)} segments >= {minlen:.0f}px')
    vis = fr.copy()
    for i, (ang, L, x1, y1, x2, y2) in enumerate(out):
        if y1 > y2: x1, y1, x2, y2 = x2, y2, x1, y1          # report top end first
        print(f'  #{i:2d} {ang:7.2f}deg L={L:4.0f}  ({x1:4.0f},{y1:4.0f})->({x2:4.0f},{y2:4.0f})')
        cv2.line(vis, (int(x1), int(y1)), (int(x2), int(y2)), (0, 0, 255), 2)
        cv2.putText(vis, str(i), (int((x1+x2)/2)+6, int((y1+y2)/2)), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 0, 180), 2)
    cv2.imwrite(f'ref/crops/lines_{n:03d}.jpg', vis, [cv2.IMWRITE_JPEG_QUALITY, 85])
