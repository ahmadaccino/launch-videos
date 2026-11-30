#!/usr/bin/env bash
# Render frames [START_F, END_F) of the film at 60fps and dump them as reference/mine/NNNN.jpg
# (absolute frame numbers, so they line up with reference/frames/NNNN.jpg).
# usage: tools/shoot.sh START_F END_F
set -euo pipefail
cd "$(dirname "$0")/.."
s=$1; e=$2
start=$(python3 -c "print($s/60)"); end=$(python3 -c "print($e/60)")
mkdir -p renders reference/mine
bunx hyperframes render --fps 60 --start "$start" --end "$end" --quality draft --quiet -o renders/_shoot.mp4 >/tmp/shoot.log 2>&1 || { tail -30 /tmp/shoot.log; exit 1; }
ffmpeg -v error -y -i renders/_shoot.mp4 -start_number "$s" -vf "scale=in_color_matrix=bt709:out_color_matrix=bt601,format=yuvj420p" -q:v 2 reference/mine/%04d.jpg
echo "frames $s..$((e-1)) -> reference/mine"
