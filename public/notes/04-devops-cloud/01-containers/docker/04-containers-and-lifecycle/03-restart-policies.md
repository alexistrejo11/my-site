# Restart Policies

> Tells the daemon whether to bring a container back after exit or daemon restart — not a substitute for orchestration health checks.

---

## Policies

| Policy | Behavior |
| ------ | -------- |
| **no** | Default — stay stopped |
| **on-failure** | Restart if exit code ≠ 0 (optional max retries) |
| **always** | Restart regardless of exit code |
| **unless-stopped** | Like always, but respect manual stop |

```bash
docker run -d --restart unless-stopped nginx:alpine
```

---

## Nuances

- Daemon reboot: `always` / `unless-stopped` containers come back
- Manual `docker stop` → `unless-stopped` won't auto-start until you `start` again
- **Crash loops** still happen — check logs; policy alone won't fix bad config
- For multi-node failover, look at Swarm/K8s instead — [[11_Ecosystem_and_Advanced/01_Docker_Swarm_Overview]]

---

## Related notes

- [[04_Containers_and_Lifecycle/01_Container_Lifecycle_States]]
- [[01_Containers/Kubernetes/05_Advanced_Ops/01_Probes_Healthchecks]]
- [[00_Docker_MOC]]
