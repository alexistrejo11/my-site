# COPY vs ADD

> Official guidance leans **COPY** unless you specifically need ADD's extra behaviors.

---

## COPY

- Copies files/dirs from **build context** only
- Explicit, predictable
- Supports `--chown`, `--from` (multi-stage)

```dockerfile
COPY --chown=app:app ./dist /app/dist
```

---

## ADD extras

| Feature | ADD | COPY |
| ------- | --- | ---- |
| Local files | Yes | Yes |
| Auto-extract tar | Yes | No |
| Remote URL | Yes (discouraged) | No |

Auto-extract can surprise you (`ADD archive.tar /app` unpacks). Remote URLs bypass some cache expectations and are brittle.

---

## Practical rule of thumb

Use **COPY** by default. Reach for **ADD** when you deliberately want tar extraction in one step — or just `COPY` the tarball and `RUN tar` for clarity.

---

## Related notes

- [[03_Dockerfile/01_Dockerfile_Syntax_and_Instructions]]
- [[03_Dockerfile/05_Dockerfile_Best_Practices]]
- [[00_Docker_MOC]]
