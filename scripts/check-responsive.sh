#!/usr/bin/env bash
set -euo pipefail
mkdir -p review
pnpm preview --ignore-lock --host 127.0.0.1 --port 4331 > review/preview.log 2>&1 &
preview_pid=$!
trap 'kill "$preview_pid" 2>/dev/null || true' EXIT
ready=false
for attempt in $(seq 1 30); do
  if curl --fail --silent http://127.0.0.1:4331/ > /dev/null; then ready=true; break; fi
  sleep 1
done
if [ "$ready" != true ]; then cat review/preview.log; exit 1; fi
SHOOT_BASE=http://127.0.0.1:4331 pnpm audit:responsive
