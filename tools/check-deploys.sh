#!/bin/sh
# check-deploys.sh — every page under cw-deploys/ carries the head standard.
# Standard (MANIFEST.md, "Page standard"): doctype, <meta charset="utf-8">, a viewport
# meta, a CW_VERSION stamp, and a tab icon that is a file, never a data: URI.
# Usage: tools/check-deploys.sh [file.html ...]   (no arguments: every page in cw-deploys)
# Exit 1 on any error. Missing icons are warnings; data-URI icons are errors.
# Also lists untracked files under cw-deploys/ — a public folder is public whether or
# not anything links to it, and `git add -A` would ship them.
# Also (8 Dec 2026, the time band bench, step 5) checks the bands' data, cw-deploys/stories/band-*.json, with
# tools/check-bands.mjs: one ERROR per fault, naming the kind, in the sentences the bench itself shows.
cd "$(dirname "$0")/.." || exit 2          # the repo root, without asking git (git may be unavailable)
if [ $# -gt 0 ]; then files="$*"; else files=$(find cw-deploys -name '*.html' | sort); fi
errors=0; warnings=0
for p in $files; do
  case "$p" in cw-deploys/*.html) ;; *) continue;; esac
  [ -f "$p" ] || continue
  bad=""
  head -c 300 "$p" | grep -qi '<!doctype html' || bad="$bad no-doctype"
  grep -qi '<meta charset="utf-8"' "$p" || bad="$bad no-charset"
  grep -q 'name="viewport"' "$p" || bad="$bad no-viewport"
  grep -q "CW_VERSION = '" "$p" || bad="$bad no-stamp"
  if grep -q 'rel="icon"[^>]*href="data:' "$p" || grep -q 'rel="apple-touch-icon"[^>]*href="data:' "$p"; then bad="$bad data-uri-icon(Safari-ignores-it)"; fi
  if [ -n "$bad" ]; then echo "ERROR $p:$bad"; errors=$((errors+1)); fi
  if ! grep -q 'rel="icon"' "$p"; then case "$p" in cw-deploys/active/*) echo "warn  $p: no tab icon"; warnings=$((warnings+1));; esac; fi
done
# The time band bench's data (step 5, 8 Dec 2026): every id once, every kind with a ribbon, ribbons older to younger in a
# place the band knows, every event in the store, no class left empty. The rules are the page's own; tools/check-bands.mjs
# runs them with node. Checked with no arguments, or when the bench page is among them.
band_check=1
if [ $# -gt 0 ]; then case " $* " in *time-band.html*) ;; *) band_check=0;; esac; fi
if [ $band_check = 1 ]; then
  if command -v node >/dev/null 2>&1; then
    out=$(node tools/check-bands.mjs 2>&1); st=$?
    echo "$out"
    if [ $st -ne 0 ]; then n=$(echo "$out" | grep -c '^ERROR'); [ "$n" -gt 0 ] || n=1; errors=$((errors + n)); fi
  else
    echo "warn  node not found: the time band's data was not checked (tools/check-bands.mjs)"; warnings=$((warnings+1))
  fi
fi
untracked=$(git ls-files --others --exclude-standard cw-deploys 2>/dev/null) || untracked=""
if [ -n "$untracked" ]; then
  echo "warn  untracked under cw-deploys/ (public if ever added; not deployed now):"
  echo "$untracked" | sed 's/^/      /'; warnings=$((warnings+1))
fi
[ $errors -eq 0 ] && echo "check-deploys: no errors ($warnings warning(s))" || echo "check-deploys: $errors error(s), $warnings warning(s)"
[ $errors -eq 0 ]
