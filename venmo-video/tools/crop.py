#!/usr/bin/env python3
"""crop.py <video> <out> <frame> [x,y,w,h] [scale] -- save a (cropped, scaled) frame"""
import sys, cv2
video, out, n = sys.argv[1], sys.argv[2], int(sys.argv[3])
cap = cv2.VideoCapture(video); cap.set(cv2.CAP_PROP_POS_FRAMES, n); ok, fr = cap.read()
if len(sys.argv) > 4 and sys.argv[4] != '-':
    x, y, w, h = [int(v) for v in sys.argv[4].split(',')]; fr = fr[y:y+h, x:x+w]
if len(sys.argv) > 5:
    s = float(sys.argv[5]); fr = cv2.resize(fr, None, fx=s, fy=s, interpolation=cv2.INTER_CUBIC if s > 1 else cv2.INTER_AREA)
cv2.imwrite(out, fr); print(out, fr.shape)
