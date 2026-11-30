#!/bin/bash
# Copy a film folder into the collection, or refresh one that is already here.
#
#   tools/import.sh /path/to/film-folder [name]
#
# Copies sources, assets, reference videos and finished renders. Leaves behind what
# is rebuilt (node_modules, engine caches, build output, extracted reference frames,
# check frames) and the folder's own lockfile and .gitignore: the collection has one
# of each at the root. Adds the folder to the root workspaces; run `bun install` after.
set -euo pipefail
[ $# -ge 1 ] || { sed -n '2,10p' "$0"; exit 1; }
root="$(cd "$(dirname "$0")/.." && pwd)"
src="$(cd "$1" && pwd)"
name="${2:-$(basename "$src")}"
[ -f "$src/package.json" ] || { echo "$src has no package.json"; exit 1; }
case "$src/" in "$root"/*) echo "$src is already inside the collection"; exit 1;; esac

rsync -a --delete \
  --exclude node_modules --exclude .git --exclude .gitignore --exclude .DS_Store \
  --exclude bun.lock --exclude bun.lockb --exclude package-lock.json --exclude pnpm-lock.yaml --exclude yarn.lock \
  --exclude .hyperframes --exclude .thumbnails --exclude .waveform-cache --exclude .crush --exclude dist \
  --exclude '/ref/frames' --exclude '/ref/sheets' --exclude '/ref/crops' \
  --exclude '/reference/frames' --exclude '/reference/sheets' --exclude '/reference/mine' --exclude '/reference/s' \
  --include '/out/' --include '/out/*.mp4' --exclude '/out/*' \
  --exclude '/renders/_*' \
  "$src/" "$root/$name/"

# A render that was being written while it was copied is not a finished render.
bad=0
while IFS= read -r -d '' video; do
  if ! ffprobe -v error -show_entries format=duration -of csv=p=0 "$video" >/dev/null 2>&1; then
    echo "warning: ${video#$root/} is not a complete video (still rendering?); import again when it is done"
    bad=1
  fi
done < <(find "$root/$name" -path "$root/$name/node_modules" -prune -o -name '*.mp4' -print0)

python3 - "$root/package.json" "$name" <<'PY'
import json, sys
path, name = sys.argv[1], sys.argv[2]
pkg = json.load(open(path))
if name not in pkg['workspaces']:
    pkg['workspaces'].append(name)
    with open(path, 'w') as fh:
        json.dump(pkg, fh, indent=2)
        fh.write('\n')
    print(f'added {name} to the root workspaces')
PY
echo "imported $name ($(du -sh "$root/$name" | cut -f1) without node_modules) from $src"
exit $bad
