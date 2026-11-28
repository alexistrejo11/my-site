# System Commands: system, prune, stats

> Docker accumulates cruft — dangling images, stopped containers, unused networks. Prune with intent.

---

## system df

```bash
docker system df
docker system df -v
```

Shows images, containers, volumes reclaimable space.

---

## prune family

```bash
docker system prune           # stopped containers, dangling images, networks
docker system prune -a        # all unused images
docker system prune --volumes # named volumes too (careful)
```

---

## stats

```bash
docker stats
docker stats web db
```

Live CPU/mem/net — host cgroup view ([[04_Containers_and_Lifecycle/04_Resource_Limits_CPU_Memory]]).

---

## info / version

```bash
docker info
docker version
```

Useful when debugging driver/storage plugins.

---

## Related notes

- [[06_Volumes_and_Storage/01_Volumes_Overview]]
- [[05_CLI_Commands/05_Docker_CLI_Cheatsheet]]
- [[00_Docker_MOC]]
