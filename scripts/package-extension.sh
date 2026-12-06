#!/bin/sh
# Builds the extension and puts it on the website as a zip holding one "synflow" folder,
# which is what people pick in chrome://extensions > Load unpacked.
set -e
cd "$(dirname "$0")/.."
pnpm --filter @synflow/extension build
tmp=$(mktemp -d)
cp -R apps/extension/.output/chrome-mv3 "$tmp/synflow"
(cd "$tmp" && zip -qr synflow-extension.zip synflow)
cp "$tmp/synflow-extension.zip" apps/web/public/synflow-extension.zip
rm -rf "$tmp"
echo "apps/web/public/synflow-extension.zip updated"
