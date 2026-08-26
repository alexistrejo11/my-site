# Containers vs Virtual Machines

> VMs virtualize hardware; containers virtualize the **OS view** of a process. Both isolate workloads — they just do it at different layers.

---

## Side-by-side (simplified)

| Aspect | Virtual machine | Container |
| ------ | ----------------- | --------- |
| Unit | Full guest OS on virtual hardware | Process(es) sharing the **host kernel** |
| Boot | Minutes (OS boot) | Seconds (process start) |
| Size | GBs (disk image) | MBs typical (layers) |
| Isolation | Strong (separate kernel) | Good (namespaces/cgroups), shared kernel |
| Use case | Mixed OS, hard multi-tenancy | Packaged Linux apps, density |

See also [[01_Containers/Virtual_Machines]] in this vault.

---

## Architecture sketch

```text
VM stack:
  App → Guest OS → Hypervisor → Host OS → Hardware

Container stack:
  App → Container runtime → Host kernel → Hardware
```

Containers **feel** like mini machines but they are really **curated process environments** — which is why you cannot run a Windows kernel app in a Linux container without emulation or a Windows container host.

---

## Trade-offs worth remembering

**Containers tend to win on**

- Density and startup time
- Dev/prod parity for Linux services
- CI build caches (layer reuse)

**VMs still make sense when**

- You need a different OS family per workload
- Compliance asks for hardware-level separation
- You run untrusted code from strangers (containers share a kernel)

In practice many platforms use **both**: VMs for tenant boundaries, containers inside for app packaging ([[01_Containers/Kubernetes/01_Architecture_and_Cluster/02_Worker_Nodes_Anatomy]]).

---

## Related notes

- [[01_Fundamentals/01_What_Is_Docker]]
- [[01_Fundamentals/03_Docker_Architecture_Engine_Daemon_Client]]
- [[00_Docker_MOC]]
