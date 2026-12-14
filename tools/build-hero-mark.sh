#!/bin/sh
# Rebuild the minified 3D hero bundle after editing assets/js/hero-mark.js.
# Output: assets/js/hero-mark.bundle.js (hero-mark.js + only the Three.js code it uses).
# Then bump hero-mark.bundle.js?v=N on #hero-mark[data-src] in index.html.
set -e
cd "$(dirname "$0")/.."
TMP=$(mktemp -d)
sed "s|\"/assets/js/vendor/three.module.js\"|\"$PWD/assets/js/vendor/three.module.js\"|" assets/js/hero-mark.js > "$TMP/entry.js"
npx --yes esbuild@0.24 "$TMP/entry.js" --bundle --minify --format=esm --target=es2020 \
  --legal-comments=eof --outfile=assets/js/hero-mark.bundle.js
rm -rf "$TMP"
