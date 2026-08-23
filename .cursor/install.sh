#!/usr/bin/env bash
set -euo pipefail

if [[ ! -f index.html ]]; then
  echo "error: index.html not found in repository root" >&2
  exit 1
fi

echo "Landsecur static site is ready"
