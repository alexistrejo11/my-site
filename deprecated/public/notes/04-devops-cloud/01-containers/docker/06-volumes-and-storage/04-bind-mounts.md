# Bind Mounts

> Host path ↔ container path. Powerful for dev; coupling to host layout can hurt prod portability.

---

## Syntax

```bash
docker run -v $(pwd)/src:/app/src:ro mydevimage
docker run --mount type=bind,source=/etc/letsencrypt,target=/certs,readonly web
```

`--mount` is more explicit than `-v` (recommended for scripts).

---

## Dev vs prod

| Context | Bind mount |
| ------- | ---------- |
| Local dev | Hot reload source |
| Prod | Usually avoid — use named volume or object storage |
| Config | Sometimes OK for read-only secrets from host (with care) |

Docker Desktop: path sharing and file watch latency can differ from native Linux.

---

## Related notes

- [[06_Volumes_and_Storage/02_Named_Volumes]]
- [[03_Dockerfile/05_Dockerfile_Best_Practices]]
- [[00_Docker_MOC]]
