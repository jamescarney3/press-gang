# Containerized Ruby on Rails and Postgres

# Prerequisites
This project requires a Docker installation and assumes a git installation.

# Installation
1. Clone the repo:
```
git clone <project repo url>
```

2. Navigate to project directory
```
cd <project name>
```

3. Build docker images for development mode
```
docker compose build
```

4. Start application in development mode
```
docker compose up
```

# API Service

## Testing
Run tests with docker compose:
```
docker compose run --rm --remove-orphans api bundle exec rails test [filespec(s)]
```

# DB Operations
Dump database with the following command:
```
# development mode
docker compose exec db pg_dump -U ${POSTGRES_USER} -d ${POSTGRES_DB}

# production mode
docker compose -f docker-compose.production.yml exec db pg_dump -U ${POSTGRES_USER} -d ${POSTGRES_DB}
```

# Production Deployment
This project was designed to run in docker containers on a home server. It assumes the following
environment variables are set prior to deployment:

```
# rails configuration (consumed by api service)
RAILS_MASTER_KEY=<generate this with rails>
CLIENT_ORIGIN=<client app url>

# client config (consumed by client service)
CLIENT_PORT=<port for client production reverse proxy>
VITE_API_HOST=<actual url for client app>

# db connection (consumed by api and db services)
POSTGRES_DB=<db name>
POSTGRES_PASSWORD=<db password>
POSTGRES_USER=<db user>

# host container config (consumed by deployment script)
PRODUCTION_ROOT_DIR=<likely a subdirectory of /usr/local>
```

# License
This project is licensed under the GPL 3.0 license.
