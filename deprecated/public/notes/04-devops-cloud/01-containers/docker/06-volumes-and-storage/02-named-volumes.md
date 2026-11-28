# Named Volumes

> Docker stores these under its volume directory — you reference them by name, not host path.

---

## Create & use

```bash
docker volume create pgdata
docker run -d -v pgdata:/var/lib/postgresql/data postgres:16
docker volume ls
docker volume inspect pgdata
```

Compose:

```yaml
volumes:
  pgdata:
services:
  db:
    volumes:
      - pgdata:/var/lib/postgresql/data
```

---

## Pros / cons

| Pros | Cons |
| ---- | ---- |
| Portable across hosts (with driver limits) | Harder to browse than bind mount |
| Docker handles permissions path | Backup needs `docker run` export or driver tools |
| Survives container recreate | Not ideal for every dev workflow |

---

## Related notes

- [[06_Volumes_and_Storage/06_Volume_Drivers_and_Backup]]
- [[06_Volumes_and_Storage/03_Anonymous_Volumes]]
- [[08_Docker_Compose/02_Services_Networks_Volumes]]
- [[00_Docker_MOC]]
