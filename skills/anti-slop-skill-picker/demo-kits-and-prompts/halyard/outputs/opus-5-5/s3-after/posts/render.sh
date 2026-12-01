#!/bin/sh
# Render each post to PNG at exact size with headless Chrome.
cd "$(dirname "$0")"
for spec in linkedin-1080x1080:1080,1080 instagram-story-1080x1920:1080,1920 x-1600x900:1600,900; do
  name=${spec%%:*}; size=${spec#*:}
  google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --force-device-scale-factor=1 --window-size=$size --virtual-time-budget=4000 \
    --screenshot="$PWD/$name.png" "file://$PWD/$name.html" 2>/dev/null
done
