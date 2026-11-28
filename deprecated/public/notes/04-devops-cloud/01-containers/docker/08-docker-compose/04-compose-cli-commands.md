# Compose CLI Commands

> `docker compose` (v2 plugin) replaced standalone `docker-compose` for most installs.

---

## Daily driver

```bash
docker compose up -d
docker compose ps
docker compose logs -f api
docker compose exec api sh
docker compose down
docker compose down -v   # remove named volumes
```

---

## Build & config

```bash
docker compose build --no-cache api
docker compose config    # render merged YAML
docker compose pull
```

---

## Profiles & scale

```yaml
services:
  debug:
    profiles: [debug]
```

```bash
docker compose --profile debug up
docker compose up -d --scale worker=3
```

---

## Related notes

- [[05_CLI_Commands/05_Docker_CLI_Cheatsheet]]
- [[08_Docker_Compose/05_Multi_Container_App_Example]]
- [[00_Docker_MOC]]
