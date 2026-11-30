#!/bin/bash
# Render frame ranges of a composition at half scale and unpack them for tools/sheet.py.
#
#   tools/render.sh PROJECT COMPOSITION START END [START END ...]
#   tools/render.sh tsa-precheck PreCheck-Motion 374 515
#
# Writes PROJECT/out/frames/f_XXXXX.jpg, numbered by composition frame.
# Then: python3 tools/sheet.py out 374 515 6 --project tsa-precheck
set -euo pipefail
if [ $# -lt 4 ]; then sed -n '2,8p' "$0"; exit 1; fi
root="$(cd "$(dirname "$0")/.." && pwd)"
project="$1"; comp="$2"; shift 2
cd "$root/$project"
mkdir -p out/frames
while [ $# -ge 2 ]; do
  bunx remotion render "$comp" out/seg.mp4 --frames="$1-$2" --scale=0.5 --crf=18 --muted --log=error
  ffmpeg -hide_banner -loglevel error -y -i out/seg.mp4 -start_number "$1" -q:v 3 out/frames/f_%05d.jpg
  echo "rendered $comp $1-$2 -> $project/out/frames"
  shift 2
done
rm -f out/seg.mp4
