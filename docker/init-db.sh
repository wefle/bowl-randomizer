#!/bin/bash
set -e

# SQL-Dateien aus dem sql-Ordner ausführen
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    $(cat /docker-entrypoint-initdb.d/01_init.sql)
EOSQL