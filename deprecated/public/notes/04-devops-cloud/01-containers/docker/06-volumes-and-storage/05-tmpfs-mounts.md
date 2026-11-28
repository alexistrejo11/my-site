# tmpfs Mounts

> Data lives in memory — fast, gone when container stops. Handy for scratch space or reducing disk writes.

---

## Usage

```bash
docker run --tmpfs /tmp:rw,noexec,nosuid,size=64m myapp
```

Compose (v3.6+):

```yaml
services:
  app:
    tmpfs:
      - /tmp
```

---

## When it helps

- Sensitive temp files never hit disk
- Reduce SSD wear for heavy temp I/O
- **Not** for anything you must keep after restart

---

## Related notes

- [[06_Volumes_and_Storage/01_Volumes_Overview]]
- [[10_Security/03_Secrets_Management]]
- [[00_Docker_MOC]]
