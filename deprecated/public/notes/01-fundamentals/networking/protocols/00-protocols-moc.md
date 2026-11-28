# Network Protocols Index

> Categorized index of protocol notes, organized by OSI-style layers. Add new notes here when you create them.

← [[00_Networking_MOC]] · [[01_OSI_Model]]

---

## Network layer (Layer 3)

Routing and logical addressing — how packets find their way across networks.

| Note | Description |
| ---- | ----------- |
| [[IP]] | Internet Protocol: datagrams, headers, IPv4 vs IPv6 at the protocol level |
| [[IP_Addresses_and_Protocols]] | Address formats, public/private space, loopback, allocation |
| [[NAT]] | Network Address Translation: sharing one public IP among many private hosts |

---

## Transport layer (Layer 4)

End-to-end delivery between processes on different hosts (identified by IP + port).

| Note | Description |
| ---- | ----------- |
| [[TCP]] | Connection-oriented, reliable, ordered byte stream |
| [[UDP]] | Connectionless datagrams — low latency, best-effort delivery |
| [[TLS]] | Encryption and authentication above TCP (also used by HTTPS, DoT, etc.) |

---

## Application layer (Layer 7)

Protocols that applications and developers interact with directly.

| Note | Description |
| ---- | ----------- |
| [[DNS]] | Domain names → records (A, AAAA, CNAME, TXT) |
| [[HTTP]] | Request/response web protocol: methods, headers, status codes |
| [[HTTPS]] | HTTP secured with TLS — ports, certificates, HSTS |
| [[GRPC]] | High-performance RPC over HTTP/2 with Protocol Buffers |
| [[WEB_RTC]] | Browser peer-to-peer real-time audio, video, and data |

---

## Cross-cutting map

```mermaid
flowchart TB
    subgraph app [Application]
        DNS
        HTTP
        HTTPS
        GRPC
        WEB_RTC
    end
    subgraph transport [Transport]
        TCP
        UDP
        TLS
    end
    subgraph network [Network]
        IP
        NAT
    end
    HTTP --> TLS
    HTTPS --> TLS
    TLS --> TCP
    GRPC --> TCP
    DNS --> UDP
    DNS --> TCP
    WEB_RTC --> UDP
    TCP --> IP
    UDP --> IP
    NAT --> IP
```

---

## Adding a new protocol note

1. Create `Protocols/Your_Protocol.md` using [[00_System/Templates/Template_Tech_Note]].
2. Set `category: "fundamentals"`, `subcategory: "networking"`, `slug: "networking-your-protocol"`.
3. Start the body with `# Title` and a `> summary` blockquote (feeds `description` in frontmatter).
4. Add a row to the appropriate section above.
5. Link related notes at the bottom under `## Related notes`.

**Slot for future notes** — uncomment or copy when you add files:

| Note | Layer | Status |
| ---- | ----- | ------ |
| DHCP | Network / App | Planned |
| ICMP | Network | Planned |
| QUIC / HTTP/3 | Transport / App | Planned |
| WebSockets | Application | Planned |
| BGP | Network | Planned |
