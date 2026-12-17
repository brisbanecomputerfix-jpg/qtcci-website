#!/bin/sh
set -e

case "$DATABASE_URL" in
  postgres://*|postgresql://*)
    echo "[QTCCI] Syncing PostgreSQL schema..."
    node ./node_modules/prisma/build/index.js db push --skip-generate
    echo "[QTCCI] Running idempotent seed..."
    node ./prisma-dist/seed.js
    ;;
esac

exec node server.js
