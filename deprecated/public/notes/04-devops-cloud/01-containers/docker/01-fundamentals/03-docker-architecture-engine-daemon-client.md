# Docker Architecture: Engine, Daemon, Client

> The `docker` command is mostly a remote control for a long-lived daemon that hands actual container work to lower-level runtimes.

---

## Components (modern layout)

| Piece | Role |
| ----- | ---- |
| **Docker CLI** | User-facing commands (`docker run`, `build`, …) |
| **dockerd** (daemon) | API server, image/build orchestration, networking hooks |
| **containerd** | Industry-standard container runtime supervisor |
| **runc** | OCI-compliant low-level runner (creates namespaces, starts process) |

Flow for `docker run` (hand-wavy):

```text
CLI → dockerd API → containerd → runc → container process
```

Older docs sometimes said "Docker Engine = dockerd only"; today Engine usually means **dockerd + containerd + runc** (and plugins).

---

## Client ↔ daemon

- Default socket: `/var/run/docker.sock` (Linux) or Docker Desktop pipe
- CLI can target remote daemons (`DOCKER_HOST`)
- **Implication:** access to the socket is effectively **root on the host** — treat it carefully ([[10_Security/01_Running_as_Non_Root]])

---

## Docker Desktop vs Linux server

| Environment | Notes |
| ----------- | ----- |
| Linux server | Engine runs natively on the host kernel |
| macOS / Windows | Lightweight Linux VM hosts the engine; bind mounts and networking have quirks |

Legacy note in vault: [[Docker Engine]] — still valid for the Desktop VM story.

---

## vs Kubernetes node

On a K8s worker, **kubelet** talks to containerd via **CRI** instead of you calling `docker` directly. Same OCI images, different control plane ([[01_Containers/Kubernetes/00_K8s_MOC]]).

---

## Related notes

- [[01_Fundamentals/04_Docker_Objects_Overview]]
- [[05_CLI_Commands/02_Container_Commands_run_ps_stop_rm]]
- [[00_Docker_MOC]]
