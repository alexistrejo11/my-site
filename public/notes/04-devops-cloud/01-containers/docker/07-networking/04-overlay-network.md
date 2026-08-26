# Overlay Network

> Encapsulated VXLAN-ish networking across Swarm nodes — services resolve by name cluster-wide.

---

## Context

- Requires **Swarm mode** (`docker swarm init`)
- `docker network create -d overlay myoverlay`
- Control plane handles service VIPs and routing mesh (legacy feature set)

---

## Modern note

Most greenfield work moved to **Kubernetes CNI** ([[01_Containers/Kubernetes/03_Networking_and_Services/03_Pod_Networking_CNI]]) rather than Swarm overlay. Still useful to recognize in older deployments.

---

## Related notes

- [[11_Ecosystem_and_Advanced/01_Docker_Swarm_Overview]]
- [[07_Networking/01_Docker_Network_Drivers]]
- [[00_Docker_MOC]]
