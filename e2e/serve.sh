#!/bin/sh
# Serves the standalone build the way the Docker image does
set -e
[ -f .next/standalone/server.js ] || { echo "Run npm run build first"; exit 1; }
rm -rf .next/standalone/.next/static .next/standalone/public
cp -R .next/static .next/standalone/.next/static
cp -R public .next/standalone/public
exec node .next/standalone/server.js
