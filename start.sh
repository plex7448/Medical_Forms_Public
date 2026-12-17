#!/usr/bin/env sh
set -eu
cd -- "$(dirname -- "$0")"
case "$(uname -s):$(uname -m)" in
  Linux:x86_64|Linux:amd64) node_bin="./runtime/linux-x64/node" ;;
  *) echo "This package supports Linux x64 and Windows x64." >&2; exit 1 ;;
esac
if [ ! -f "$node_bin" ]; then
  echo "Bundled runtime not found. Extract the entire project archive." >&2
  exit 1
fi
chmod u+x "$node_bin"
exec "$node_bin" update-supervisor.cjs
