# Container Networking Modes

> `--network` picks which network namespace the container joins. Default is bridge; host mode trades isolation for performance.

---

## Modes

| Mode | Behavior |
| ---- | -------- |
| **bridge** (default) | Private network + NAT to host — [[07_Networking/02_Bridge_Network]] |
| **host** | Uses host interfaces directly — [[07_Networking/03_Host_Network]] |
| **none** | No external networking (`lo` only) |
| **container:**\<id\> | Share another container's network stack |
| **user-defined** | Custom bridge with DNS — [[07_Networking/05_Custom_Networks_and_DNS]] |

Set at run: `docker run --network mynet …`

---

## Choosing (rough guide)

| Need | Often pick |
| ---- | ---------- |
| Typical microservice on one host | user-defined bridge |
| Max throughput, Linux-only | host (careful with ports) |
| Sidecar sharing localhost sockets | `container:` mode |
| Batch job, no network | `none` |

Compose creates a project network per stack by default ([[08_Docker_Compose/02_Services_Networks_Volumes]]).

---

## Related notes

- [[07_Networking/06_Port_Mapping]]
- [[04_Containers_and_Lifecycle/01_Container_Lifecycle_States]]
- [[00_Docker_MOC]]
