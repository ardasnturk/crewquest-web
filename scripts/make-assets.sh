#!/bin/sh
# Renders public/assets/icon.png (1024) and og.png (1200x630) from the SVGs in scripts/ using macOS qlmanage + sips.
set -e
cd "$(dirname "$0")"
tmp=$(mktemp -d)
qlmanage -t -s 1200 -o "$tmp" icon.svg >/dev/null 2>&1
qlmanage -t -s 1200 -o "$tmp" og.svg >/dev/null 2>&1
sips -z 1024 1024 "$tmp/icon.svg.png" --out ../public/assets/icon.png >/dev/null
sips --cropToHeightWidth 630 1200 --cropOffset 285 0 "$tmp/og.svg.png" --out ../public/assets/og.png >/dev/null
rm -rf "$tmp"
