"""assets/video/b-screens.mp4: reference frames 192-335 with the headline painted out up to frame 252 (vector text replaces it)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from plate import *
def textmask(im, x0, x1, y0, y1):
    roi = im[y0:y1, x0:x1].astype(int)
    sat = roi.max(axis=2) - roi.min(axis=2); lum = roi.mean(axis=2)
    return ((sat < 22) & (lum < 236)).astype(np.uint8)
w = Writer(os.path.join(BASE, '../assets/video/b-screens.mp4'))
for f, im in read_frames(192, 336):
    if f <= 252:
        y0, y1 = (466, 616) if f < 241 else (502, 600)
        x0 = 280
        x1 = 790 if f < 200 else 1190 if f < 208 else 1560 if f < 248 else 1330
        m = cv2.dilate(textmask(im, x0, x1, y0, y1), np.ones((9, 9), np.uint8))
        im[y0:y1, x0:x1][m > 0] = (255, 255, 255)
    w.write(im)
w.close()
