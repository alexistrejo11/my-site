# Images vs Containers

> An **image** is the recipe; a **container** is dinner tonight. You can cook the same recipe many times; each meal is its own instance.

---

## Image

- **Read-only** stack of layers (Union FS)
- Identified by **tag** (human) and **digest** (content hash) — [[02_Images/03_Tags_and_Digests]]
- Built from a **Dockerfile** or pulled from a registry
- Shared layers save disk when many images reuse `ubuntu:22.04`, etc.

---

## Container

- Image + **thin writable layer** (copy-on-write)
- Has runtime state: running, paused, exited
- Files written inside the container (outside mounts) **disappear** with `docker rm` unless committed to a new image (uncommon in prod)

---

## Analogy table

| | Image | Container |
| - | ----- | --------- |
| Created by | `docker build`, `pull` | `docker run`, `create` |
| Filesystem | Read-only layers | RW layer on top |
| Lifecycle | Stored on disk until `rmi` | created → running → exited |
| Scale-out | One image, N containers | Each replica is a container |

---

## Practical habit

Treat images as **versioned artifacts** in CI; treat containers as **cattle** — replace rather than repair. Stateful data belongs in **volumes** ([[06_Volumes_and_Storage/01_Volumes_Overview]]).

---

## Related notes

- [[02_Images/02_Image_Layers_and_Caching]]
- [[04_Containers_and_Lifecycle/01_Container_Lifecycle_States]]
- [[00_Docker_MOC]]
