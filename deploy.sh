#!/bin/sh
# Pobiera nowy kod i buduje stronę na serwerze. Wynik trafia do folderu strona/.
# Gdy budowanie się nie uda, w strona/ zostaje poprzednia wersja.
set -e
cd "$(dirname "$0")"

if [ ! -f src/cv.ts ]; then
  echo "Brakuje src/cv.ts. Wgraj swój plik albo zacznij od przykładu: cp src/cv.example.ts src/cv.ts" >&2
  exit 1
fi

git pull --ff-only

# Limit pamięci na budowanie (MLUBOS_BUILD_MEM) jest wspólny dla całego serwera.
# Bez tego pliku strona buduje się bez limitu.
LIMITY=/opt/mikrus/limity.env
if [ -f "$LIMITY" ]; then
  set -- --env-file "$LIMITY"
else
  set --
fi
docker compose "$@" run --rm -T web sh -c 'npm ci && npm run build && rm -rf strona && mv dist strona'
echo "Gotowe: strona/"
