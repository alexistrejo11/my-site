# Docker Hub

> Default public registry — `docker pull nginx` usually means Docker Hub unless configured otherwise.

---

## Concepts

| Term | Meaning |
| ---- | ------- |
| **Repository** | `library/nginx` or `myuser/myapp` |
| **Tag** | Mutable pointer (`latest`, `1.25`) |
| **Namespace** | User or org prefix |

---

## Practical notes

- **Rate limits** on anonymous/authenticated pulls — CI should login or mirror
- Official images (`library/*`) maintained by Docker or upstream
- Scanning available (plans vary) — [[10_Security/02_Image_Scanning]]

```bash
docker login
docker pull nginx:1.25-alpine
docker push myuser/myapp:1.0
```

---

## Related notes

- [[09_Registries_and_Distribution/02_Private_Registries]]
- [[02_Images/03_Tags_and_Digests]]
- [[00_Docker_MOC]]
