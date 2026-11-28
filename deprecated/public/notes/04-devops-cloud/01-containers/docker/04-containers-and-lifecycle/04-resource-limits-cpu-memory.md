# Resource Limits: CPU and Memory

> Without limits, one hungry container can starve the host. cgroups enforce the ceiling — when you set them.

---

## Memory

```bash
docker run -m 512m --memory-swap 512m myapp
```

| Flag | Effect |
| ---- | ------ |
| `-m` / `--memory` | Hard limit (RSS-ish) |
| `--memory-swap` | Total memory+swap (`-1` = unlimited swap) |
| `--oom-kill-disable` | Dangerous — avoid in prod |

Exceeding memory → **OOM killed** (exit 137). Similar to K8s limits — [[01_Containers/Kubernetes/05_Advanced_Ops/02_Resource_Management]].

---

## CPU

```bash
docker run --cpus 1.5 myapp
# or
docker run --cpu-shares 512 myapp
```

| Flag | Effect |
| ---- | ------ |
| `--cpus` | CFS quota shorthand (e.g. 1.5 cores) |
| `--cpu-shares` | Relative weight under contention |
| `--cpuset-cpus` | Pin to specific CPUs |

---

## Observability

```bash
docker stats
```

Use limits in Compose too (`deploy.resources` in v3+ / `mem_limit` legacy fields — check compose version).

---

## Related notes

- [[05_CLI_Commands/04_System_Commands_system_prune_stats]]
- [[01_Fundamentals/02_Containers_vs_Virtual_Machines]]
- [[00_Docker_MOC]]
