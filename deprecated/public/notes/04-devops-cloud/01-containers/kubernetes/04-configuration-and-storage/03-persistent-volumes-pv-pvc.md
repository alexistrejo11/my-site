# Persistent Volumes (PV) and Claims (PVC)

**PersistentVolume** is cluster storage. **PersistentVolumeClaim** is a Pod’s request for storage. **StorageClass** enables dynamic provisioning (EBS, Azure Disk, NFS, …).

> **PVC** ≈ named Docker volume request; **PV** ≈ actual disk/volume provisioned by the platform. Data survives Pod deletion when bound to a PVC.

> Hub: [[00_K8s_MOC]]

## PV and PVC binding

- [ ] Access modes: RWO, ROX, RWX
- [ ] Capacity requests

## StorageClass

- [ ] `provisioner`, `parameters`, `reclaimPolicy`
- [ ] Default StorageClass

## StatefulSet integration

- [ ] `volumeClaimTemplates` — [[02_Workloads_and_Compute/04_StatefulSets_and_Jobs]]

## Course notes

- [ ] 
- [ ] 

