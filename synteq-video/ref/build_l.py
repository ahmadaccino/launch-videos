"""assets/video/l-pool.mp4: reference frames 2041-2184 (pool footage) with the white dots and the white wordmark inpainted;
both are redrawn as vectors in compositions/l-pool.html."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from plate import *
w = Writer(os.path.join(BASE, '../assets/video/l-pool.mp4'))
for f, im in read_frames(2041, 2185):
    white = (im.min(axis=2) > (205 if f < 2111 else 190)).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(white, 8)
    mask = np.zeros(im.shape[:2], np.uint8)
    for i in range(1, n):
        x, y, bw, bh, a = st[i]
        is_dot = 120 < a < 3200 and abs(bw - bh) < 12
        in_logo = f >= 2111 and 690 < x + bw / 2 < 1230 and 460 < y + bh / 2 < 640
        if is_dot or in_logo: mask[lab == i] = 255
    if mask.any():
        mask = cv2.dilate(mask, np.ones((13, 13), np.uint8))
        im = cv2.inpaint(im, mask, 9, cv2.INPAINT_TELEA)
    w.write(im)
w.close()
