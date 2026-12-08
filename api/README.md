# API

## Running tests

The `api` service test suite requires a PostgreSQL connection to run.

To run the test suite in the default container, run the `rails test` command in an `api` service container:

```sh
docker compose run --rm api rails test
```

The test environment connects to the separate `press_gang_test` database.

Pending image uploads expire after 24 hours. Configure the deployment scheduler to run
`bin/rails uploads:purge_expired` daily; the task removes expired temporary attachments and their stored files.
