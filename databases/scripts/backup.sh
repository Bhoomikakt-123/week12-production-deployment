#!/usr/bin/env bash
set -e
pg_dump "$DATABASE_URL" > backup-$(date +%F).sql
echo "Backup completed"
