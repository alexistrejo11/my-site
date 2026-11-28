# Anonymous Volumes

> A volume without a human-chosen name — Docker assigns a random ID directory.

---

## How they appear

```bash
docker run -v /data nginx:alpine   # anonymous volume at /data
```

Also created when Dockerfile has `VOLUME` instruction and you don't mount over it.

---

## Gotchas

- Easy to **orphan** — `docker ps -a` gone but volume remains
- `docker volume ls` shows long hash names
- Cleanup: `docker volume prune` (only unused)

Prefer **named volumes** when data matters ([[06_Volumes_and_Storage/02_Named_Volumes]]).

---

## Related notes

- [[06_Volumes_and_Storage/01_Volumes_Overview]]
- [[05_CLI_Commands/04_System_Commands_system_prune_stats]]
- [[00_Docker_MOC]]
