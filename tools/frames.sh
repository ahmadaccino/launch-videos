#!/bin/bash
# Unpack a film's render into half-scale frames for tools/sheet.py (any engine).
#
#   tools/frames.sh FILM [VIDEO]
#   tools/frames.sh tsa-precheck                 # uses the film's "launch.out" from package.json
#   python3 tools/sheet.py out 374 515 6 --project tsa-precheck
set -euo pipefail
if [ $# -lt 1 ]; then sed -n '2,6p' "$0"; exit 1; fi
root="$(cd "$(dirname "$0")/.." && pwd)"
film="$root/$1"
video="${2:-$(cd "$film" && bun -e 'console.log((await Bun.file("package.json").json()).launch?.out ?? "")')}"
[ -n "$video" ] && [ -f "$film/$video" ] || { echo "no render found for $1: run \`bun run render\` in it, or pass the video"; exit 1; }
rm -rf "$film/out/frames" && mkdir -p "$film/out/frames"
ffmpeg -hide_banner -loglevel error -y -i "$film/$video" -vf 'scale=trunc(iw/4)*2:trunc(ih/4)*2' -start_number 0 -q:v 3 "$film/out/frames/f_%05d.jpg"
echo "$(ls "$film/out/frames" | wc -l | tr -d ' ') frames in $1/out/frames"
