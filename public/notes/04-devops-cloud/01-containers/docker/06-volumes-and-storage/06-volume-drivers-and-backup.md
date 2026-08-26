# Volume Drivers and Backup

> Default `local` driver is fine on one machine; clusters often need NFS, cloud, or CSI equivalents.

---

## Drivers

```bash
docker volume create --driver local myvol
# plugins: rexray/ebs, netshare, etc.
```

Swarm can scope volumes to nodes; K8s uses PV/PVC instead at scale.

---

## Backup patterns

**Tar via helper container**

```bash
docker run --rm -v pgdata:/data -v $(pwd):/backup alpine \
  tar czf /backup/pgdata.tgz -C /data .
```

**Restore**

```bash
docker run --rm -v pgdata:/data -v $(pwd):/backup alpine \
  tar xzf /backup/pgdata.tgz -C /data
```

For databases, vendor tools (pg_dump, mongodump) often beat raw file copy while running.

---

## Related notes

- [[06_Volumes_and_Storage/02_Named_Volumes]]
- [[01_Containers/Kubernetes/04_Configuration_and_Storage/03_Persistent_Volumes_PV_PVC]]
- [[00_Docker_MOC]]
