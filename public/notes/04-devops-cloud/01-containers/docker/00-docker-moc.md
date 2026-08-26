# Docker Master Roadmap

> **Containers on one machine:** Docker packages apps into portable images and runs them with isolation on a single host. When you need scheduling across many nodes, the natural next step is [[01_Containers/Kubernetes/00_K8s_MOC|Kubernetes]] — same images, different orchestration layer.

**Prerequisites in this vault**

| Topic | Note |
| ----- | ---- |
| VMs vs containers (high level) | [[01_Containers/Virtual_Machines]] |
| Kernel isolation concepts | [[01_Fundamentals/Operating_Systems/Kernel]] |

---

## Learning path

### 01 — Fundamentals

| Note | Focus |
| ---- | ----- |
| [[01_Fundamentals/01_What_Is_Docker]] | What Docker is for, mental model |
| [[01_Fundamentals/02_Containers_vs_Virtual_Machines]] | Containers vs full VMs |
| [[01_Fundamentals/03_Docker_Architecture_Engine_Daemon_Client]] | Engine, daemon, CLI, containerd |
| [[01_Fundamentals/04_Docker_Objects_Overview]] | Images, containers, networks, volumes |

### 02 — Images

| Note | Focus |
| ---- | ----- |
| [[02_Images/01_Images_vs_Containers]] | Immutable image vs mutable container |
| [[02_Images/02_Image_Layers_and_Caching]] | Layer stack, build cache |
| [[02_Images/03_Tags_and_Digests]] | Mutable tags vs immutable digests |
| [[02_Images/04_Multi_Stage_Builds]] | Slim runtime images from build stages |

### 03 — Dockerfile

| Note | Focus |
| ---- | ----- |
| [[03_Dockerfile/01_Dockerfile_Syntax_and_Instructions]] | Core instructions |
| [[03_Dockerfile/02_ENTRYPOINT_vs_CMD]] | Default process and arguments |
| [[03_Dockerfile/03_ENV_ARG_and_Build_Args]] | Runtime vs build-time config |
| [[03_Dockerfile/04_COPY_vs_ADD]] | Prefer COPY; when ADD appears |
| [[03_Dockerfile/05_Dockerfile_Best_Practices]] | Layer order, .dockerignore, security |

### 04 — Containers and lifecycle

| Note | Focus |
| ---- | ----- |
| [[04_Containers_and_Lifecycle/01_Container_Lifecycle_States]] | created → running → exited |
| [[04_Containers_and_Lifecycle/02_Container_Networking_Modes]] | bridge, host, none, container |
| [[04_Containers_and_Lifecycle/03_Restart_Policies]] | no, on-failure, always, unless-stopped |
| [[04_Containers_and_Lifecycle/04_Resource_Limits_CPU_Memory]] | cgroups, OOM, CPU shares |

### 05 — CLI commands

| Note | Focus |
| ---- | ----- |
| [[05_CLI_Commands/01_Image_Commands_build_pull_push_rmi]] | build, pull, push, rmi |
| [[05_CLI_Commands/02_Container_Commands_run_ps_stop_rm]] | run, ps, stop, rm |
| [[05_CLI_Commands/03_Inspecting_Commands_logs_exec_inspect_top]] | logs, exec, inspect, top |
| [[05_CLI_Commands/04_System_Commands_system_prune_stats]] | system df, prune, stats |
| [[05_CLI_Commands/05_Docker_CLI_Cheatsheet]] | Quick reference |

### 06 — Volumes and storage

| Note | Focus |
| ---- | ----- |
| [[06_Volumes_and_Storage/01_Volumes_Overview]] | Persistence model |
| [[06_Volumes_and_Storage/02_Named_Volumes]] | Managed volumes |
| [[06_Volumes_and_Storage/03_Anonymous_Volumes]] | Ephemeral volume dirs |
| [[06_Volumes_and_Storage/04_Bind_Mounts]] | Host path mapping |
| [[06_Volumes_and_Storage/05_tmpfs_Mounts]] | RAM-backed mounts |
| [[06_Volumes_and_Storage/06_Volume_Drivers_and_Backup]] | Plugins, export, restore |

### 07 — Networking

| Note | Focus |
| ---- | ----- |
| [[07_Networking/01_Docker_Network_Drivers]] | bridge, host, overlay, macvlan, … |
| [[07_Networking/02_Bridge_Network]] | Default NAT bridge |
| [[07_Networking/03_Host_Network]] | Share host network namespace |
| [[07_Networking/04_Overlay_Network]] | Multi-host (Swarm) |
| [[07_Networking/05_Custom_Networks_and_DNS]] | User-defined bridges, service names |
| [[07_Networking/06_Port_Mapping]] | `-p`, publish vs expose |

### 08 — Docker Compose

| Note | Focus |
| ---- | ----- |
| [[08_Docker_Compose/01_Compose_File_Structure]] | `compose.yaml` anatomy |
| [[08_Docker_Compose/02_Services_Networks_Volumes]] | Multi-service wiring |
| [[08_Docker_Compose/03_Environment_Variables_and_env_files]] | env, `.env`, interpolation |
| [[08_Docker_Compose/04_Compose_CLI_Commands]] | up, down, logs, exec |
| [[08_Docker_Compose/05_Multi_Container_App_Example]] | Web + DB stack |

### 09 — Registries and distribution

| Note | Focus |
| ---- | ----- |
| [[09_Registries_and_Distribution/01_Docker_Hub]] | Public registry, rate limits |
| [[09_Registries_and_Distribution/02_Private_Registries]] | Harbor, ECR, GCR, self-hosted |
| [[09_Registries_and_Distribution/03_Image_Publishing_Workflow]] | Tag, push, CI promotion |

### 10 — Security

| Note | Focus |
| ---- | ----- |
| [[10_Security/01_Running_as_Non_Root]] | USER, capabilities, rootless |
| [[10_Security/02_Image_Scanning]] | CVE scanning in CI |
| [[10_Security/03_Secrets_Management]] | Avoid baking secrets; runtime injection |

### 11 — Ecosystem and advanced

| Note | Focus |
| ---- | ----- |
| [[11_Ecosystem_and_Advanced/01_Docker_Swarm_Overview]] | Built-in orchestration (legacy context) |
| [[11_Ecosystem_and_Advanced/02_Docker_in_CI_CD]] | Build pipelines, DinD, BuildKit |
| [[11_Ecosystem_and_Advanced/03_Docker_vs_Podman]] | Daemon vs daemonless |

---

## Docker → Kubernetes mental model

| Docker | Kubernetes |
| ------ | ---------- |
| `docker run` | Pod (+ Deployment) |
| Image | `image` in container spec |
| `docker compose` | Multiple manifests / Helm |
| `-p 8080:80` | Service + Ingress |
| Named volume | PersistentVolumeClaim |
| `-e` / env file | ConfigMap / Secret |

See [[01_Containers/Kubernetes/00_K8s_MOC]] for the cluster side.

---

## Progress

| Module | Status |
| ------ | ------ |
| Fundamentals | 📝 Scaffolded |
| Images & Dockerfile | 📝 Scaffolded |
| Lifecycle & CLI | 📝 Scaffolded |
| Storage & networking | 📝 Scaffolded |
| Compose & registries | 📝 Scaffolded |
| Security & ecosystem | 📝 Scaffolded |
