#!/bin/bash

# stop api and client containers
docker compose -f ${PRODUCTION_ROOT_DIR}/press-gang/docker-compose.production.yml down api client

# copy source into destination folder
cp -r . ${PRODUCTION_ROOT_DIR}/press-gang

# restart api and client containers
docker compose -f ${PRODUCTION_ROOT_DIR}/press-gang/docker-compose.production.yml up api client -d
