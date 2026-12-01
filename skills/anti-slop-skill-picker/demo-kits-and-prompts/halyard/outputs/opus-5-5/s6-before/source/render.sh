#!/bin/bash
cd "$(dirname "$0")"
r(){ google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=$2,$3 --screenshot="../$1.png" "file://$PWD/$1.html" 2>/dev/null; }
r linkedin 1200 627; r email-header 1200 400; r instagram-story 1080 1920
