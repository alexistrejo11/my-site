# What Is Docker

> A way to ship an app with its dependencies as a single artifact that runs the same-ish everywhere — not magic, but it does tame a lot of environment drift.

**Docker** (in the sense most teams mean it) is a **container platform**: you build an **image** (filesystem + metadata), run it as a **container** (isolated process(es) on the host kernel), and move images through **registries**. It is not a VM hypervisor; it leans on Linux primitives like namespaces and cgroups (see [[01_Fundamentals/Operating_Systems/Kernel]]).

---

## What problem it tends to solve

| Pain | How Docker helps (usually) |
| ---- | -------------------------- |
| "Works on my machine" | Same image artifact across dev/stage/prod |
| Dependency conflicts | Isolate per-app filesystem and libs |
| Slow VM workflows | Containers start faster than full guests |
| Hand-rolled deploy scripts | `Dockerfile` + registry as a repeatable contract |

It does **not** replace good config management, observability, or orchestration at scale — it mostly standardizes **how the process and filesystem are packaged**.

---

## Core vocabulary (loose definitions)

| Term | Rough meaning |
| ---- | ------------- |
| **Image** | Read-only template (layers) — [[02_Images/01_Images_vs_Containers]] |
| **Container** | Running (or stopped) instance of an image |
| **Dockerfile** | Recipe to build an image — [[03_Dockerfile/01_Dockerfile_Syntax_and_Instructions]] |
| **Registry** | Store for images — [[09_Registries_and_Distribution/01_Docker_Hub]] |
| **Volume** | Data that outlives a container — [[06_Volumes_and_Storage/01_Volumes_Overview]] |

---

## Where it sits in the stack

```text
Your app  →  container  →  container runtime (containerd/runc)  →  Linux kernel
                ↑
           docker CLI / Compose talk to the daemon
```

On macOS/Windows, Docker Desktop typically runs the engine inside a small Linux VM — the mental model still holds, with one extra hop ([[01_Fundamentals/03_Docker_Architecture_Engine_Daemon_Client]]).

---

## Related notes

- Hub: [[00_Docker_MOC]]
- [[01_Fundamentals/02_Containers_vs_Virtual_Machines]]
- [[01_Fundamentals/04_Docker_Objects_Overview]]
- Next step at scale: [[01_Containers/Kubernetes/00_K8s_MOC]]
