"""assets/video/e-laptop.mp4: reference frames 602-667 (laptop footage) with the typed line, caret and red icon inpainted
from frame 608 to 657. Before 608 the line is still a soft blur fading in, and from 658 the whole shot blurs out, so those keep the original pixels."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from plate import *
LAST = 657
w = Writer(os.path.join(BASE, '../assets/video/e-laptop.mp4'))
stats = []
for f, im in read_frames(602, 668):
    if 608 <= f <= LAST:
        y0, y1, x0, x1 = 474, 598, 680, 1380
        roi = im[y0:y1, x0:x1].astype(int)
        lum = roi.min(axis=2)
        local = cv2.medianBlur(roi.astype(np.uint8), 31).min(axis=2).astype(int)
        bright = (lum > 212) | ((lum - local > 38) & (lum > 150))
        red = (roi[..., 2] > 150) & (roi[..., 1] < 125) & (roi[..., 0] < 115) & (roi[..., 2] - roi[..., 1] > 70)
        m = (bright | red).astype(np.uint8)
        m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
        m = cv2.dilate(m, np.ones((11, 11), np.uint8))
        stats.append((f, int(m.sum())))
        full = np.zeros(im.shape[:2], np.uint8); full[y0:y1, x0:x1] = m * 255
        im = cv2.inpaint(im, full, 9, cv2.INPAINT_TELEA)
    w.write(im)
w.close()
print(stats[::6])
