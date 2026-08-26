# Host Network

> Container processes bind directly on host ports — no `-p` mapping layer.

---

## Usage

```bash
docker run --network host myapp
```

---

## Implications

| Aspect | Effect |
| ------ | ------ |
| Ports | `-p` ignored; app listens on host interfaces |
| Performance | Slightly less NAT overhead |
| Isolation | Weaker — port conflicts with host services |
| Portability | Linux-native; Docker Desktop behavior differs |

Fine for local perf tuning; think twice in shared multi-tenant hosts.

---

## Related notes

- [[04_Containers_and_Lifecycle/02_Container_Networking_Modes]]
- [[07_Networking/02_Bridge_Network]]
- [[00_Docker_MOC]]
