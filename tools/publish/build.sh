#!/bin/sh
# Assemble what may be read online into one folder (default: _site): the front page, site/ and the
# 90-day page. The folder keeps the repository's own paths, so every link works the same in both.
# It is for a host that must not see the working material, for example a second repository that
# holds only the published pages. On the project's own GitHub Pages the same selection is made by
# _config.yml.
#   sh tools/publish/build.sh [folder]
set -eu
cd "$(dirname "$0")/../.."
OUT="${1:-_site}"
case "$OUT" in ""|"/"|"."|".."|*..*) echo "refusing to write to '$OUT'" >&2; exit 1 ;; esac

rm -rf "$OUT"
mkdir -p "$OUT/print"
cp index.html "$OUT"/
cp -R site "$OUT"/site
cp -R print/90-days "$OUT"/print/90-days
find "$OUT" -name .DS_Store -delete
# no Jekyll on the host: the folder is served as it is
: > "$OUT/.nojekyll"

node tools/publish/check.mjs "$OUT"
echo "$(find "$OUT" -type f | wc -l | tr -d ' ') files, $(du -sk "$OUT" | cut -f1) KB in $OUT"
