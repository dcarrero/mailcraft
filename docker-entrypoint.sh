#!/bin/sh
set -e

# Apply pending database migrations unless disabled (RUN_MIGRATIONS=false)
if [ "${RUN_MIGRATIONS:-true}" = "true" ]; then
  echo "Applying database migrations..."
  MIGRATE_RESOLVE_FROM=/app/server.js node /migrate/migrate.mjs /migrate/migrations
fi

exec "$@"
