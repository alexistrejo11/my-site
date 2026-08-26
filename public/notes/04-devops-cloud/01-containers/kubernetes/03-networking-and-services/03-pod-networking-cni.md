# Pod Networking and CNI

Every Pod gets a **cluster-routable IP**. **CNI plugins** (Calico, Cilium, Flannel, …) configure bridges, overlays, or eBPF datapaths on each node.

> Builds on Linux **network namespaces**—the same isolation primitive [[01_Containers/Docker/Docker Engine|Docker]] uses—extended so every Pod IP is reachable per cluster network policy.

> Hub: [[00_K8s_MOC]]

## IP-per-Pod model

- [ ] Flat or overlay network
- [ ] No NAT between Pods (typical goal)

## CNI plugin responsibilities

- [ ] Assign IP, configure routes, optional NetworkPolicy enforcement

## Popular CNIs

- [ ] Calico — BGP, NetworkPolicy
- [ ] Cilium — eBPF, observability
- [ ] Flannel — simple overlay

## NetworkPolicy

- [ ] Firewall between Pods/namespaces (advanced)

## Course notes

- [ ] 
- [ ] 

