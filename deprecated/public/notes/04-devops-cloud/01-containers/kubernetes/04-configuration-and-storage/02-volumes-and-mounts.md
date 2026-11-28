# Volumes and Mounts

Containers in a Pod can share **volumes**. Some volumes live only as long as the Pod (**emptyDir**); others map host paths or cloud disks.

> **emptyDir** ≈ anonymous volume tied to one container lifecycle. **hostPath** ≈ bind mount from node filesystem (use carefully in multi-tenant clusters).

> Hub: [[00_K8s_MOC]]

## Volume types (overview)

- [ ] `emptyDir`
- [ ] `hostPath`
- [ ] `configMap` / `secret` as volumes

## Mount paths

- [ ] `volumeMounts` in container spec
- [ ] Permissions and subPath

## When data must survive Pod restart

- [ ] → [[04_Configuration_and_Storage/03_Persistent_Volumes_PV_PVC]]

## Course notes

- [ ] 
- [ ] 

