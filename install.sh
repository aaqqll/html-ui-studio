#!/bin/sh
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
node -e "const [a,b]=process.versions.node.split('.').map(Number);if(a<20||(a===20&&b<19))process.exit(1)"
exec node "$ROOT/scripts/install.mjs" "$@"
