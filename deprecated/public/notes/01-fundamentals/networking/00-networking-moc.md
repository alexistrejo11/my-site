# Networking: Fundamentals & Protocols

> Learning path from how the Internet works through the OSI model to individual protocol deep dives.

## Start here

| Note | Description |
| ---- | ----------- |
| [[00_How_the_Internet_Works]] | End-to-end path: bits, ISPs, DNS, encryption, metadata |
| [[01_OSI_Model]] | Seven-layer reference model and how real protocols map to it |
| [[Protocols/00_Protocols_MOC]] | Index of every protocol note, grouped by layer |

---

## Core concepts (before protocols)

| Note | Description |
| ---- | ----------- |
| [[Protocols/IP_Addresses_and_Protocols]] | IPv4, IPv6, public vs private, loopback, IANA/RIRs |
| [[Protocols/NAT]] | Why private addresses need translation; NAT tables and port forwarding |

---

## Protocol library

See [[Protocols/00_Protocols_MOC]] for the full categorized list. Quick links by concern:

| Concern | Notes |
| ------- | ----- |
| **Addressing & routing** | [[Protocols/IP]], [[Protocols/IP_Addresses_and_Protocols]], [[Protocols/NAT]] |
| **Reliable transport** | [[Protocols/TCP]] |
| **Fast / datagram transport** | [[Protocols/UDP]] |
| **Naming** | [[Protocols/DNS]] |
| **Web** | [[Protocols/HTTP]], [[Protocols/HTTPS]], [[Protocols/TLS]] |
| **RPC & real-time** | [[Protocols/GRPC]], [[Protocols/WEB_RTC]] |

---

## Suggested reading order

1. [[00_How_the_Internet_Works]] — big picture
2. [[Protocols/IP_Addresses_and_Protocols]] — what snake through everything
3. [[01_OSI_Model]] — vocabulary for layers
4. [[Protocols/DNS]] → [[Protocols/TCP]] / [[Protocols/UDP]] → [[Protocols/HTTP]] → [[Protocols/TLS]] / [[Protocols/HTTPS]]
5. Specialized topics as needed: [[Protocols/NAT]], [[Protocols/GRPC]], [[Protocols/WEB_RTC]]

---

## Adding new notes

Place protocol notes under `01_Fundamentals/Networking/Protocols/`. Use [[00_System/Templates/Template_Tech_Note]] frontmatter (`category: fundamentals`, `subcategory: networking`). Add a row to [[Protocols/00_Protocols_MOC]] under the right layer group.

**Planned topics** (create when ready):

- DHCP, ICMP, BGP
- WebSockets, SSE
- QUIC / HTTP/3
- SMTP, IMAP, FTP (legacy but still seen)
- DNS over HTTPS (DoH) / DNS over TLS (DoT)

---

## Related sections

- [[01_Fundamentals/Computer_Architecture/00_MOC|Computing Master Index]] — Part 4 links here
- [[04_DevOps_Cloud/01_Containers/Kubernetes/03_Networking_and_Services/03_Pod_Networking_CNI|Kubernetes Pod Networking]] — applies these concepts in clusters

---

## Progress

| Area | Status |
| ---- | ------ |
| Big picture & OSI | Ready |
| Network / transport layer | Ready |
| Application & security protocols | Ready |
| Advanced (gRPC, WebRTC) | Ready |
