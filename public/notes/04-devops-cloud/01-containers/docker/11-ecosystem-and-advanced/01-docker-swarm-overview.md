# Docker Swarm Overview

> Built-in clustering — simpler than K8s, less ecosystem momentum today. Still shows up in older stacks.

---

## Model

```bash
docker swarm init
docker service create --replicas 3 -p 80:80 nginx:alpine
```

- **Managers** run control plane (Raft)
- **Workers** run tasks
- **Services** replace single-container mental model
- **Overlay network** for cross-node DNS — [[07_Networking/04_Overlay_Network]]

---

## vs Kubernetes

| | Swarm | Kubernetes |
| - | ----- | ---------- |
| Complexity | Lower | Higher |
| Ecosystem | Smaller | Huge |
| YAML | Compose-like stack deploy | Native API + Helm |

Greenfield orchestration usually means K8s ([[01_Containers/Kubernetes/00_K8s_MOC]]) — Swarm knowledge helps with legacy maintenance.

---

## Related notes

- [[07_Networking/04_Overlay_Network]]
- [[04_Containers_and_Lifecycle/03_Restart_Policies]]
- [[00_Docker_MOC]]
