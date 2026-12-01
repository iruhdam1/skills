#!/bin/sh
# Render each piece at its exact size with headless Chrome.
cd "$(dirname "$0")"
shoot() { google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --allow-file-access-from-files --virtual-time-budget=4000 --window-size="$2,$3" \
  --screenshot="$PWD/$1.png" "file://$PWD/$1.html" 2>/dev/null; }
for f in ${@:-linkedin-1080x1080 email-header-1200x400 instagram-story-1080x1920}; do
  w=$(echo "$f" | sed -E 's/.*-([0-9]+)x([0-9]+)$/\1/'); h=$(echo "$f" | sed -E 's/.*-([0-9]+)x([0-9]+)$/\2/')
  [ -f "$f.html" ] && shoot "$f" "$w" "$h"
done
