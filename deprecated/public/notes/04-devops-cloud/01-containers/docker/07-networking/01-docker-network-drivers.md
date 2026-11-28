# Docker Network Drivers

> The driver decides how containers get IPs and how traffic flows — pick one per network.

---

## Built-in drivers

| Driver | Scope | Notes |
| ------ | ----- | ----- |
| **bridge** | Single host | Default NAT — [[07_Networking/02_Bridge_Network]] |
| **host** | Single host | No isolation — [[07_Networking/03_Host_Network]] |
| **overlay** | Multi-host | Swarm — [[07_Networking/04_Overlay_Network]] |
| **macvlan** | Single host | Containers on LAN MAC/IP |
| **none** | — | Disable networking |

```bash
docker network create -d bridge mynet
```

---

## Choosing

- Single host apps → **bridge** (user-defined)
- Latency-sensitive on Linux → **host** (trade-offs)
- Legacy Swarm clusters → **overlay**
- L2 integration with physical network → **macvlan**

---

## Related notes

- [[07_Networking/05_Custom_Networks_and_DNS]]
- [[04_Containers_and_Lifecycle/02_Container_Networking_Modes]]
- [[00_Docker_MOC]]
