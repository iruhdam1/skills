#!/usr/bin/env bash
# Renders each slide of charts/index.html to a 1600x900 PNG with headless Chrome.
set -euo pipefail
dir="$(cd "$1/charts" && pwd)"
names=(01-arr 02-churn 03-partial-refunds)
for n in 1 2 3; do
  google-chrome --headless=new --no-sandbox --hide-scrollbars \
    --force-device-scale-factor=1 --window-size=1600,900 \
    --virtual-time-budget=4000 \
    --screenshot="$dir/${names[$((n-1))]}.png" \
    "file://$dir/index.html?slide=$n" 2>/dev/null
done
ls -la "$dir"
