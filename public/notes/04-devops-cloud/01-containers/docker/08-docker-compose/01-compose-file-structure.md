# Compose File Structure

> `compose.yaml` (or `docker-compose.yml`) declares multi-container apps — one file, many services.

---

## Top-level keys

```yaml
name: mystack
services:
  web:
    image: nginx:alpine
networks:
  default:
volumes:
  data:
```

Modern Compose v2 often omits `version:` key — plugin merges with Docker CLI.

---

## Service block (typical fields)

| Field | Purpose |
| ----- | ------- |
| `image` / `build` | Where container comes from |
| `ports` | Publish ports |
| `environment` / `env_file` | Config |
| `volumes` | Mounts |
| `depends_on` | Start order (not health-aware alone) |
| `restart` | Restart policy |

---

## Related notes

- [[08_Docker_Compose/02_Services_Networks_Volumes]]
- [[08_Docker_Compose/05_Multi_Container_App_Example]]
- [[00_Docker_MOC]]
