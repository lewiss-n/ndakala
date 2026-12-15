#!/bin/sh
# Nightly backup of the database and all uploaded files.
set -eu
STAMP=$(date +%Y-%m-%d_%H%M)
DEST=/backups
KEEP=${BACKUP_KEEP_DAYS:-14}
mkdir -p "$DEST"

echo "[$(date)] Backing up database…"
PGPASSWORD="$POSTGRES_PASSWORD" pg_dump -h db -U "$POSTGRES_USER" -d "$POSTGRES_DB" --no-owner --format=custom \
  -f "$DEST/db-$STAMP.dump"

echo "[$(date)] Backing up uploaded files…"
tar -czf "$DEST/uploads-$STAMP.tar.gz" -C /data $(cd /data && ls -d uploads private 2>/dev/null)

echo "[$(date)] Removing backups older than $KEEP days…"
find "$DEST" -type f \( -name 'db-*.dump' -o -name 'uploads-*.tar.gz' \) -mtime +"$KEEP" -delete

echo "[$(date)] Done: $(ls -1 "$DEST" | wc -l) files in $DEST"
