#!/usr/bin/env bash
set -euo pipefail
mkdir -p review
pnpm audit --json > review/dependencies.json
pnpm check
pnpm exec playwright install chromium
bash scripts/check-responsive.sh
