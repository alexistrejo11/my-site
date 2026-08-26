# Volumes Overview

> Container filesystems are ephemeral; anything you care about should probably live on a mount or external store.

---

## Options

| Mechanism | Managed by Docker | Typical use |
| --------- | ----------------- | ----------- |
| **Named volume** | Yes | DB data, shared between containers |
| **Anonymous volume** | Yes (no easy name) | Legacy patterns, sometimes auto-created |
| **Bind mount** | No (host path) | Dev hot-reload, config files |
| **tmpfs** | Yes (RAM) | Secrets, temp files |

---

## Mount syntax

```bash
docker run -v mydata:/var/lib/postgresql/data app
docker run -v /host/path:/container/path:ro app
docker run --tmpfs /tmp:rw,noexec,nosuid app
```

---

## Lifecycle traps

- `docker rm` does **not** delete named volumes by default
- `docker volume prune` removes **unused** volumes — double-check names
- Bind mounts follow **host permissions** — UID mapping bites on Desktop Mac

---

## Related notes

- [[06_Volumes_and_Storage/02_Named_Volumes]]
- [[06_Volumes_and_Storage/04_Bind_Mounts]]
- [[01_Containers/Kubernetes/04_Configuration_and_Storage/02_Volumes_and_Mounts]]
- [[00_Docker_MOC]]
