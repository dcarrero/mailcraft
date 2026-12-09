#!/bin/sh
set -e

# Apply pending database migrations unless disabled (RUN_MIGRATIONS=false)
if [ "${RUN_MIGRATIONS:-true}" = "true" ]; then
  echo "Applying database migrations..."
  (cd /migrate && node node_modules/prisma/build/index.js migrate deploy)
fi

exec "$@"
