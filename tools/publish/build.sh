#!/bin/sh
# Assemble what goes online: sh tools/publish/build.sh [out]   (default out: _site)
#
# Only site/ is published. The home page stands at the root of the address, the
# dashboard under /dashboard/. Nothing else of the project is copied: no briefs,
# no research, no cuts, no tools. The script stops if a page lacks noindex or a
# path would point outside the published folder.
set -eu
cd "$(dirname "$0")/../.."
OUT="${1:-_site}"
DOMAIN="borgosanto.bballin.me"

# The film version of the home page lives in site/home-film until it has moved to site/home.
HOME_SRC="site/home"
if [ -d site/home-film ]; then HOME_SRC="site/home-film"; fi

rm -rf "$OUT"
mkdir -p "$OUT"
cp -R "$HOME_SRC"/. "$OUT"/
cp -R site/dashboard "$OUT"/dashboard

# The dashboard shares the home page's fonts. In site/ they are at ../home/fonts;
# with the home page at the root they are one level up.
for f in "$OUT"/dashboard/*.html; do
  sed 's#\.\./home/fonts/#../fonts/#g' "$f" > "$f.tmp" && mv "$f.tmp" "$f"
done
for f in "$OUT"/dashboard/css/*.css; do
  sed 's#\.\./\.\./home/fonts/#../../fonts/#g' "$f" > "$f.tmp" && mv "$f.tmp" "$f"
done

find "$OUT" -name .DS_Store -delete
: > "$OUT/.nojekyll"
printf '%s\n' "$DOMAIN" > "$OUT/CNAME"

# Checks
fail=0
for f in "$OUT/index.html" "$OUT/it.html" "$OUT/brand.html" "$OUT/dashboard/index.html"; do
  [ -f "$f" ] || { echo "missing: $f"; fail=1; }
done
for f in $(find "$OUT" -name '*.html'); do
  grep -qi '<meta name="robots" content="noindex' "$f" || { echo "no noindex: $f"; fail=1; }
done
if grep -rn 'home/fonts\|home-film' "$OUT" --include='*.html' --include='*.css' --include='*.js'; then
  echo "a path still names the source folder"; fail=1
fi
if grep -n -E '(href|src|poster)="(\.\./|/[^/])' "$OUT"/*.html; then
  echo "a root page points outside the published folder"; fail=1
fi
if grep -n -E '(href|src|poster)="(\.\./\.\./|/[^/])' "$OUT"/dashboard/*.html; then
  echo "a dashboard page points outside the published folder"; fail=1
fi
[ "$fail" -eq 0 ] || { echo "build stopped"; exit 1; }

echo "home page from $HOME_SRC"
echo "$(find "$OUT" -type f | wc -l | tr -d ' ') files, $(du -sk "$OUT" | cut -f1) KB, for https://$DOMAIN/"
