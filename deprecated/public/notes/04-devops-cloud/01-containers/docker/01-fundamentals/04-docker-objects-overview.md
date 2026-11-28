# Docker Objects Overview

> Four object types show up in almost every Docker conversation. Getting comfortable with how they relate saves a lot of debugging time.

---

## The main four

| Object | Mutable? | Typical purpose |
| ------ | -------- | --------------- |
| **Image** | No (tags move; layers are content-addressed) | Blueprint for filesystem + default config |
| **Container** | Yes (writable layer, state) | Running or stopped instance |
| **Network** | Config is mutable | Connectivity between containers / host |
| **Volume** | Data persists independently | Storage that survives container delete |

---

## Relationships

```text
Image  --docker run-->  Container
                          ├── attached to Network(s)
                          └── mounted Volume(s) / bind mounts
```

- One image → many containers
- Containers on the same **user-defined bridge** get DNS names ([[07_Networking/05_Custom_Networks_and_DNS]])
- **Deleting a container** does not delete its image; **anonymous volumes** may linger unless pruned

---

## Less common objects (still useful)

| Object | Notes |
| ------ | ----- |
| **Build cache** | Speeds `docker build` — [[02_Images/02_Image_Layers_and_Caching]] |
| **Context** | Remote builders / `docker buildx` |
| **Plugin** | Volume/network drivers, etc. |

---

## Related notes

- [[02_Images/01_Images_vs_Containers]]
- [[06_Volumes_and_Storage/01_Volumes_Overview]]
- [[07_Networking/01_Docker_Network_Drivers]]
- [[00_Docker_MOC]]
