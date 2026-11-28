# Kubernetes Master Roadmap

> **From Docker to Kubernetes:** You package apps with [[01_Containers/Docker/00_Docker_MOC|Docker]] and run them locally with the engine and CLI. **Kubernetes** orchestrates those same **container images** across a **cluster**—scheduling, networking, scaling, and self-healing at production scale.

**Prerequisites in this vault**

| Topic | Note |
| ----- | ---- |
| Docker roadmap | [[01_Containers/Docker/00_Docker_MOC]] |
| What Docker is / objects | [[01_Containers/Docker/01_Fundamentals/01_What_Is_Docker]] |
| Engine, daemon, containerd | [[01_Containers/Docker/01_Fundamentals/03_Docker_Architecture_Engine_Daemon_Client]] |
| VMs vs containers | [[01_Containers/Virtual_Machines]] |

---

## Learning path

### 01 — Architecture and cluster

| Note | Focus |
| ---- | ----- |
| [[01_Architecture_and_Cluster/01_Control_Plane_Components]] | API Server, etcd, Scheduler, Controller Manager |
| [[01_Architecture_and_Cluster/02_Worker_Nodes_Anatomy]] | Kubelet, kube-proxy, container runtime (CRI) |
| [[01_Architecture_and_Cluster/03_Declarative_Vs_Imperative]] | YAML manifests vs `kubectl` commands |

### 02 — Workloads and compute

| Note | Focus |
| ---- | ----- |
| [[02_Workloads_and_Compute/01_Pods_Lifecycle]] | Pod states, init containers |
| [[02_Workloads_and_Compute/02_ReplicaSets]] | Replication and self-healing |
| [[02_Workloads_and_Compute/03_Deployments]] | RollingUpdate vs Recreate |
| [[02_Workloads_and_Compute/04_StatefulSets_and_Jobs]] | Stateful apps and batch jobs |

### 03 — Networking and services

| Note | Focus |
| ---- | ----- |
| [[03_Networking_and_Services/01_ClusterIP_NodePort_LB]] | Service types |
| [[03_Networking_and_Services/02_Ingress_Controllers]] | HTTP routing (Nginx, Traefik, …) |
| [[03_Networking_and_Services/03_Pod_Networking_CNI]] | IP-per-Pod model and CNI plugins |

### 04 — Configuration and storage

| Note | Focus |
| ---- | ----- |
| [[04_Configuration_and_Storage/01_ConfigMaps_and_Secrets]] | Config and sensitive data |
| [[04_Configuration_and_Storage/02_Volumes_and_Mounts]] | Ephemeral container storage |
| [[04_Configuration_and_Storage/03_Persistent_Volumes_PV_PVC]] | PV, PVC, StorageClass |

### 05 — Advanced operations

| Note | Focus |
| ---- | ----- |
| [[05_Advanced_Ops/01_Probes_Healthchecks]] | Liveness, Readiness, Startup |
| [[05_Advanced_Ops/02_Resource_Management]] | Requests, limits, OOMKilled |
| [[05_Advanced_Ops/03_Namespaces_and_RBAC]] | Isolation and access control |

---

## Docker → Kubernetes mental model

| Docker concept | Kubernetes equivalent |
| -------------- | ---------------------- |
| `docker run` | Pod (+ controller such as Deployment) |
| Image | `image` in container spec (often from same registry you use with Docker) |
| `docker-compose.yml` | Multiple manifests or Helm chart |
| Published port `-p` | Service (`ClusterIP`, `NodePort`, `LoadBalancer`) + Ingress |
| Named volume | PersistentVolume + PersistentVolumeClaim |
| Env file / `-e` | ConfigMap / Secret |
| Single host | Cluster of nodes |

The **container runtime** on each node (containerd, CRI-O, etc.) pulls and runs **OCI images**—the same artifacts you build with `docker build` or CI pipelines.

---

## kubectl cheat sheet

### Context and discovery

```bash
kubectl config current-context
kubectl get nodes -o wide
kubectl get all -n <namespace>
kubectl api-resources
kubectl explain pod.spec.containers
```

### Apply and diff

```bash
kubectl apply -f deployment.yaml
kubectl diff -f deployment.yaml
kubectl delete -f deployment.yaml
```

### Workloads

```bash
kubectl get pods,deployments,rs -n <namespace>
kubectl describe pod <name> -n <namespace>
kubectl logs <pod> -c <container> -f
kubectl exec -it <pod> -- /bin/sh
kubectl rollout status deployment/<name>
kubectl rollout undo deployment/<name>
```

### Debugging

```bash
kubectl get events -n <namespace> --sort-by='.lastTimestamp'
kubectl top pods -n <namespace>    # metrics-server required
```

---

## Glossary

| Term | Meaning |
| ---- | ------- |
| **Cluster** | Set of nodes running containerized workloads, managed by Kubernetes |
| **Control plane** | Components that manage the cluster (API server, etcd, scheduler, controllers) |
| **Node** | Worker machine (VM or bare metal) that runs Pods |
| **Pod** | Smallest deployable unit; one or more containers sharing network/storage |
| **Deployment** | Declarative controller for stateless apps (ReplicaSet + rollout strategy) |
| **Service** | Stable network endpoint for a set of Pods |
| **Ingress** | HTTP/HTTPS routing into the cluster |
| **Namespace** | Virtual cluster partition for teams or environments |
| **CRI** | Container Runtime Interface—how kubelet talks to containerd/CRI-O |
| **CNI** | Container Network Interface—how Pods get IP connectivity |

---

## Progress

| Module | Status |
| ------ | ------ |
| Architecture | 📝 Scaffolded |
| Workloads | 📝 Scaffolded |
| Networking | 📝 Scaffolded |
| Config & storage | 📝 Scaffolded |
| Advanced ops | 📝 Scaffolded |
