"""assets/video/c-developers.mp4: reference frames 336-433 with the headlines removed (vector text replaces them).
336-389: "Developers" / "Spend" sit on white, so they are painted out.  390-433: "hours dealing with" is white on photos, so it is inpainted."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from plate import *
def dark_text(roi):
    a = roi.astype(int); sat = a.max(axis=2) - a.min(axis=2); lum = a.mean(axis=2)
    return ((sat < 26) & (lum < 238)).astype(np.uint8)
TOP = [(390, 508), (416, 508), (418, 505), (420, 503), (422, 500), (424, 495), (426, 490), (428, 481), (430, 466), (432, 440), (433, 422)]
def top(f): return float(np.interp(f, [t[0] for t in TOP], [t[1] for t in TOP]))
w = Writer(os.path.join(BASE, '../assets/video/c-developers.mp4'))
for f, im in read_frames(336, 434):
    if f < 390:
        # keep clear of the photo window, which is still large and central while the words fly in
        rects = ((0, 96, 560, 266), (1420, 836, 1920, 1014)) if f < 342 else ((0, 96, 640, 266), (640, 96, 1010, 232), (1000, 836, 1920, 1014))
        for (x0, y0, x1, y1) in rects:
            roi = im[y0:y1, x0:x1]
            m = cv2.dilate(dark_text(roi), np.ones((9, 9), np.uint8))
            bright = roi[roi.min(axis=2) > 244]
            roi[m > 0] = np.median(bright, axis=0) if len(bright) else (255, 255, 255)
    else:
        t = int(top(f)); y0, y1 = max(0, t - 16), t + 85 + 34
        x0, x1 = 490, (1010 if f < 396 else 1340 if f < 402 else 1570)
        roi = im[y0:y1, x0:x1]
        late = f >= 424  # the line fades and blurs on its way out, so the key has to loosen
        m = (roi.min(axis=2) > (222 if not late else 205 - (f - 424) * 3)).astype(np.uint8)
        m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        early = f in (390, 391, 392, 396, 397, 398, 402, 403, 404)
        m = cv2.dilate(m, np.ones((15, 15) if late else (13, 13) if early else (9, 9), np.uint8))
        full = np.zeros(im.shape[:2], np.uint8); full[y0:y1, x0:x1] = m * 255
        im = cv2.inpaint(im, full, 7, cv2.INPAINT_TELEA)
    w.write(im)
w.close()
