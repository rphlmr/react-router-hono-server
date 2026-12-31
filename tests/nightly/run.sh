#!/usr/bin/env bash

set -euo pipefail

if [[ ! -f /source/package.json ]]; then
  echo "Mount the repository read-only at /source." >&2
  exit 1
fi

case "${RRHS_NIGHTLY_RUNTIME:-}" in
  aws | bun | cloudflare | node) ;;
  *)
    echo "RRHS_NIGHTLY_RUNTIME must name a supported runtime." >&2
    exit 1
    ;;
esac

tar \
  --exclude=.git \
  --exclude=build \
  --exclude=coverage \
  --exclude=dist \
  --exclude=node_modules \
  --exclude=out \
  -C /source \
  -cf - \
  . | tar -C /worktree -xf -
cd /worktree

if (( $# > 0 )); then
  exec "$@"
fi

export RRHS_LATEST_COMPATIBLE=1

node tests/nightly/install.ts
vp run "test:${RRHS_NIGHTLY_RUNTIME}"
