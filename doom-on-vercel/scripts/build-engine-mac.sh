#!/bin/sh
set -eu
project=$(pwd)
if [ -x assets/doomgeneric ]; then
  exit 0
fi
mkdir -p assets
checkout=$(mktemp -d)
trap 'rm -rf "$checkout"' EXIT
git -C "$checkout" init -q
git -C "$checkout" fetch -q --depth=1 https://github.com/ozkl/doomgeneric e257a09527062bfb986b6e5e0780839b6cbd5b71
git -C "$checkout" checkout -q FETCH_HEAD
cd "$checkout/doomgeneric"
cp "$project/port/doomgeneric_pipe.c" .
objects=$(sed -n 's/^SRC_DOOM = //p' Makefile | sed 's/doomgeneric_xlib.o/doomgeneric_pipe.o/')
zig="$(which zig)"
flags="-O2 -DNORMALUNIX -DLINUX -D_DEFAULT_SOURCE -DDOOMGENERIC_RESX=320 -DDOOMGENERIC_RESY=200"
targets=$(printf 'build/%s ' $objects)
make -j2 CC="$zig cc -target aarch64-linux-musl" "SRC_DOOM=$objects" "CFLAGS=$flags" $targets
"$zig" cc -target aarch64-linux-musl -static -s build/*.o -lm -o "$project/assets/doomgeneric"
