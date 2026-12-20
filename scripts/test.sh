#!/usr/bin/env bash
set -euo pipefail
BASE="${BASE_URL:-http://localhost:3000}"
echo "Frontend:"
curl -fsS "$BASE/health/frontend"; echo
echo "Development tickets:"
curl -fsS "$BASE/api/dev/tickets"; echo
echo "Production tickets:"
curl -fsS "$BASE/api/prod/tickets"; echo
echo "All HTTP checks passed."
