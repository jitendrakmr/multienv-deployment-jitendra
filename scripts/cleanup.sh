#!/usr/bin/env bash
set -euo pipefail
docker compose down
echo "Containers stopped. Persistent MongoDB volume retained."
echo "To delete database data too, run: docker compose down -v"
