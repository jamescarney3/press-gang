#!/bin/bash

# set stricter error handling
# -e: exit immediately on pipeline fail
# -u: treat unset variables as errors on param expansion
# -o pipefail: return value of last command to exit with non-zero status, exit
# with zero status if none fail
set -euo pipefail

# set a script directory by getting the dirname of the location of the script
# being executed, cd-ing into it, and calling pwd in nested subshells
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"

# allow for variable exports, source from .env file, then disallow variable exports
set -a
source "$SCRIPT_DIR/.env"
set +a

# stop api and client containers
docker compose -f ${PRODUCTION_ROOT_DIR}/press-gang/docker-compose.production.yml down api client

# copy source into destination folder
cp -r . ${PRODUCTION_ROOT_DIR}/press-gang

# rebuild build the client container
docker compose -f ${PRODUCTION_ROOT_DIR}/press-gang/docker-compose.production.yml build client

# restart api and client containers
docker compose -f ${PRODUCTION_ROOT_DIR}/press-gang/docker-compose.production.yml up api client -d
