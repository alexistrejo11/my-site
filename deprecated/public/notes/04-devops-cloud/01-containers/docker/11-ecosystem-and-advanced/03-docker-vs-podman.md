# Docker vs Podman

> Both run OCI images; Docker centers on `dockerd`, Podman aims for daemonless + rootless by default.

---

## Comparison

| Aspect | Docker | Podman |
| ------ | ------ | ------ |
| Daemon | `dockerd` required | No central daemon |
| Rootless | Optional (rootless mode) | First-class |
| Compose | `docker compose` | `podman-compose` / compose spec |
| Socket | `/var/run/docker.sock` | `podman socket` for API compat |
| K8s | Desktop includes K8s | `podman generate kube` (niche) |

`alias docker=podman` works for many commands — not all (Swarm, some networking).

---

## When Podman shows up

- RHEL/Fedora defaults
- Security policies dislike root daemon
- systemd user units running rootless containers

Images built with either are generally interchangeable on OCI runtimes.

---

## Related notes

- [[01_Fundamentals/03_Docker_Architecture_Engine_Daemon_Client]]
- [[10_Security/01_Running_as_Non_Root]]
- [[00_Docker_MOC]]
