> Docker is software plattform that allows create, deploy and execute application inside of containers. Basically, it's the tool that made the classic programmer phrase, "But it worked on my computer," obsolete.


# 1. What is it and what is it for?

Docker packages and application and all his dependencies in a standard unit called container

- **Portability:** The same container that runs on your laptop will run the same on a cloud server or on a colleague's computer.
- **Isolation:** Multiple applications can coexist on the same server without interfering with each other (for example, one that uses Python 2 and another that uses Python 3).
- **Efficiency:**  It is much lighter and simpler than a traditional virtual machine.


# 2. System Architecture Level Operation

To understand how Docker works "behind the scenes", it needs to be compared to [[Virtual Machines]]. Meanwhile a Virtual Machine emulates a complete hardware, Docker does something smarter:  **It shares the system's core ([[Kernel]])** using the [[Docker Engine]]

---

> **Updated structure:** See [[00_Docker_MOC]] for the full Docker learning path (images, Dockerfile, Compose, networking, security).

## Next: Kubernetes

Docker solves **build, ship, and run on one machine**. When you need **scheduling, scaling, and self-healing across many hosts**, move to **[[01_Containers/Kubernetes/00_K8s_MOC|Kubernetes]]**—it runs the **same container images** via a **container runtime** on each node (see [[01_Containers/Kubernetes/01_Architecture_and_Cluster/02_Worker_Nodes_Anatomy|Worker Nodes]]).

### The technical pillars in the Linux Kernel

Docker 