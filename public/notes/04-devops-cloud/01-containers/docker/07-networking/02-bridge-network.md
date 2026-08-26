# Bridge Network

> Default `docker0` bridge + user-defined bridges — containers get private IPs, outbound NAT via host.

---

## default bridge vs user-defined

| | `bridge` (default) | user-defined bridge |
| - | ------------------ | ------------------- |
| DNS by name | No (legacy links) | Yes |
| Isolation | All on same bridge | Per-network |
| Compose default | — | Creates project network |

Prefer **user-defined** for multi-container apps.

---

## Traffic flow (simplified)

```text
container (172.17.0.2) → NAT → host eth0 → internet
host → published port (-p) → container
```

iptables rules managed by dockerd (implementation detail).

---

## Related notes

- [[07_Networking/06_Port_Mapping]]
- [[07_Networking/05_Custom_Networks_and_DNS]]
- [[01_Fundamentals/Networking/Protocols/NAT]] (vault fundamentals)
- [[00_Docker_MOC]]
