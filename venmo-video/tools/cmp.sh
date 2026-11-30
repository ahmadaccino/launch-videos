#!/bin/bash
# tools/cmp.sh "<frame,frame,...>" [name]  -- snapshot those reference frames of the composition next to the original
set -e
cd "$(dirname "$0")/.."
frames="$1"; name="${2:-cmp}"
times=$(python3 -c "print(','.join(f'{int(n)/60+0.002:.5f}' for n in '$frames'.split(',')))")
rm -rf out/$name
bunx hyperframes@0.10.2 snapshot --at "$times" --no-end --against ref/source.mp4 -o out/$name >/dev/null 2>&1 || { echo "snapshot failed"; bunx hyperframes@0.10.2 snapshot --at "$times" --no-end -o out/$name 2>&1 | tail -20; exit 1; }
python3 - "$frames" "$name" <<'PY'
import sys, cv2, numpy as np, glob
frames = sys.argv[1].split(','); name = sys.argv[2]
mine = sorted(glob.glob(f'out/{name}/frame-*.png')); ref = sorted(glob.glob(f'out/{name}/ref-*.png'))
rows = []
for n, a, b in zip(frames, mine, ref):
    A, B = cv2.imread(a), cv2.imread(b)
    B = cv2.resize(B, (A.shape[1], A.shape[0]))
    d = np.abs(A.astype(np.int16) - B.astype(np.int16)).mean()
    w = 640; h = round(w * A.shape[0] / A.shape[1])
    a2, b2 = cv2.resize(A, (w, h), interpolation=cv2.INTER_AREA), cv2.resize(B, (w, h), interpolation=cv2.INTER_AREA)
    blend = cv2.addWeighted(a2, 0.5, b2, 0.5, 0)
    for im, lab in ((a2, f'mine f{n}'), (b2, f'ref f{n}'), (blend, f'overlay d={d:.1f}')):
        cv2.rectangle(im, (0, 0), (190, 24), (0, 0, 0), -1); cv2.putText(im, lab, (5, 17), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1, cv2.LINE_AA)
    rows.append(np.hstack([a2, np.full((h, 4, 3), 60, np.uint8), b2, np.full((h, 4, 3), 60, np.uint8), blend]))
    print(f'f{n}: mean abs diff {d:.2f}')
sheet = np.vstack([np.vstack([r, np.full((4, r.shape[1], 3), 60, np.uint8)]) for r in rows])
cv2.imwrite(f'out/{name}.jpg', sheet, [cv2.IMWRITE_JPEG_QUALITY, 88]); print(f'out/{name}.jpg', sheet.shape)
PY
