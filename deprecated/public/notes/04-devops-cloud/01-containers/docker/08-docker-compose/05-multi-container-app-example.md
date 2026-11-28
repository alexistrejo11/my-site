# Multi-Container App Example

> Small reference stack — web + API + Postgres + Redis. Adjust to taste.

---

## compose.yaml (sketch)

```yaml
name: bookstore

services:
  web:
    build: ./frontend
    ports:
      - "8080:80"
    depends_on:
      - api

  api:
    build: ./backend
    environment:
      DATABASE_URL: postgres://postgres:postgres@db:5432/bookstore
      REDIS_URL: redis://cache:6379/0
    depends_on:
      - db
      - cache

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: bookstore
    volumes:
      - pgdata:/var/lib/postgresql/data

  cache:
    image: redis:7-alpine

volumes:
  pgdata:
```

---

## Workflow

```bash
docker compose up -d --build
docker compose logs -f api
curl localhost:8080
docker compose down
```

For production you'd externalize secrets, healthchecks, and resource limits — this is a dev-shaped starting point.

---

## K8s parallel

Same components become Deployments + Services + PVC in [[01_Containers/Kubernetes/00_K8s_MOC]].

---

## Related notes

- [[08_Docker_Compose/02_Services_Networks_Volumes]]
- [[08_Docker_Compose/04_Compose_CLI_Commands]]
- [[00_Docker_MOC]]
