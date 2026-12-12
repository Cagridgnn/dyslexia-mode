#!/bin/sh
# Chrome Web Store'a yüklenecek zip'i üretir; sunucu, test ve mağaza dosyaları pakete girmez.
set -e
cd "$(dirname "$0")"
v=$(python3 -c "import json;print(json.load(open('manifest.json'))['version'])")
out="store/disleksi-modu-$v.zip"
rm -f "$out"
zip -qr -X "$out" manifest.json background.js content.js popup.html popup.js style.css icons fonts -x "*.DS_Store"
echo "$out"
