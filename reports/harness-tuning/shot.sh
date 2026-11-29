#!/usr/bin/env bash
# Renders each HTML page named on the command line to a PNG of the same name,
# 1600 x 900 CSS pixels at twice the density, with headless Edge.
set -euo pipefail
dir="$(cd "$(dirname "$0")" && pwd -W)"
edge="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
mkdir -p "$(dirname "$0")/png"
for page in "$@"; do
  name="${page%.html}"
  MSYS_NO_PATHCONV=1 "$edge" --headless=new --disable-gpu --hide-scrollbars \
    --force-device-scale-factor=2 --window-size=1600,900 --virtual-time-budget=5000 \
    --allow-file-access-from-files --user-data-dir="$dir/edge-profile" \
    --screenshot="$dir/png/$name.png" "file:///$dir/$page" 2>/dev/null
  echo "$dir/png/$name.png"
done
