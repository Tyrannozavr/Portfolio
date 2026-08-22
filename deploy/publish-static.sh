#!/usr/bin/env bash
# Сборка статики tyrannozavr.ru (nuxt generate) и выкладка на VPS.
# Использование:
#   ./deploy/publish-static.sh              # только generate → .output/public
#   ./deploy/publish-static.sh /var/www/tyrannozavr   # generate + rsync локально
#   DEPLOY_HOST=ridewise-avito ./deploy/publish-static.sh   # rsync на прод
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

DEST="${1:-}"
DEPLOY_HOST="${DEPLOY_HOST:-}"

echo "[publish-static] generate…"
pnpm generate

OUT="$ROOT/.output/public"
if [[ ! -f "$OUT/index.html" ]]; then
  echo "[publish-static] ERROR: нет $OUT/index.html" >&2
  exit 1
fi

if [[ -n "$DEST" ]]; then
  echo "[publish-static] rsync → $DEST"
  sudo mkdir -p "$DEST"
  sudo rsync -av --delete "$OUT/" "$DEST/"
elif [[ -n "$DEPLOY_HOST" ]]; then
  REMOTE="${DEPLOY_REMOTE_DIR:-/var/www/tyrannozavr}"
  echo "[publish-static] rsync → $DEPLOY_HOST:$REMOTE"
  ssh "$DEPLOY_HOST" "mkdir -p '$REMOTE'"
  rsync -av --delete "$OUT/" "$DEPLOY_HOST:$REMOTE/"
else
  echo "[publish-static] OK: $OUT ($(du -sh "$OUT" | cut -f1))"
  echo "Укажите каталог или DEPLOY_HOST=… для выкладки."
fi
