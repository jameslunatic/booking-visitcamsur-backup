#!/usr/bin/env bash
# Run any command in a throwaway container: testing env, in-memory SQLite, random APP_KEY and NO
# network by default, so tests and commands can never reach a real database or the live API.
# Uses the local Sail image (PHP 8.4 and Node).
#
# Usage:
#   scripts/sandbox.sh php artisan test --compact            # full PHP suite
#   scripts/sandbox.sh php artisan test --filter=ReviewLinkPageTest
#   scripts/sandbox.sh npx vue-tsc --noEmit                  # type check
#   SANDBOX_NETWORK=bridge scripts/sandbox.sh npm ci         # only when internet is needed
#
# Env: SANDBOX_IMAGE (default sail-8.4/app:latest), SANDBOX_NETWORK (default none)
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd -W 2>/dev/null || pwd)"
IMAGE="${SANDBOX_IMAGE:-sail-8.4/app:latest}"
NETWORK="${SANDBOX_NETWORK:-none}"

if [ $# -eq 0 ]; then
  echo "usage: scripts/sandbox.sh <command...>" >&2
  exit 1
fi

KEY="base64:$(head -c 32 /dev/urandom | base64)"

MSYS_NO_PATHCONV=1 docker run --rm --network "$NETWORK" --entrypoint "" \
  -v "$ROOT":/var/www/html -w /var/www/html \
  -e APP_ENV=testing -e APP_KEY="$KEY" -e APP_DEBUG=true \
  -e APP_ROUTES_CACHE=/tmp/no-routes-cache.php \
  -e DB_CONNECTION=sqlite -e DB_DATABASE=:memory: \
  -e DB_HOST= -e DB_PORT= -e DB_USERNAME= -e DB_PASSWORD= \
  -e QUEUE_CONNECTION=sync -e CACHE_STORE=array \
  -e SESSION_DRIVER=array -e MAIL_MAILER=array -e REDIS_CLIENT=array \
  "$IMAGE" "$@"
