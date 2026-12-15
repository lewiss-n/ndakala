#!/bin/sh
# Restore a backup:  docker compose exec backup /restore.sh 2026-12-09_0200
set -eu
STAMP=${1:?Give the backup date, e.g. 2026-12-09_0200 (see the backups folder)}
echo "Restoring database from db-$STAMP.dump…"
PGPASSWORD="$POSTGRES_PASSWORD" pg_restore -h db -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists --no-owner "/backups/db-$STAMP.dump"
echo "Restoring uploaded files from uploads-$STAMP.tar.gz…"
tar -xzf "/backups/uploads-$STAMP.tar.gz" -C /data
echo "Done. Restart the app: docker compose restart app"
