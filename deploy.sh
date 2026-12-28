#!/usr/bin/env bash
# Publica la portada de lab.catastral.cl (web/). El servidor se pasa por entorno; nunca va en el repo.
# Uso: DEPLOY_HOST=usuario@servidor ./deploy.sh [--dry-run]
set -euo pipefail
VPS="${DEPLOY_HOST:?define DEPLOY_HOST=usuario@servidor}"; DEST="${DEPLOY_DEST:-/var/www/lab.catastral.cl}"
DRY=""; [ "${1:-}" = "--dry-run" ] && DRY="--dry-run"
cd "$(dirname "$0")"
rsync -av $DRY --chmod=Fu=rw,Fgo=r,Du=rwx,Dgo=rx web/index.html web/lab.js web/analitica.js web/favicon.svg web/fonts "$VPS:$DEST/"
[ -z "$DRY" ] && curl -s -o /dev/null -w "lab.catastral.cl -> %{http_code}\n" https://lab.catastral.cl/
