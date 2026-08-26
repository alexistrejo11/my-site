# Running as Non-Root

> Root inside container ≈ root on host if kernel breakout happens — running as a normal UID is cheap insurance.

---

## Dockerfile

```dockerfile
RUN adduser -D -u 10001 app
USER app
```

Match `USER` to ownership of copied files (`COPY --chown=app:app`).

---

## Runtime

```bash
docker run --user 10001:10001 myapp
```

OpenShift/K8s often enforce arbitrary UID — design images accordingly.

---

## Rootless Docker

Docker daemon and containers as unprivileged user — different socket paths, some feature gaps. Worth exploring on dev laptops.

Drop capabilities: `--cap-drop ALL` + add only what's needed.

---

## Related notes

- [[03_Dockerfile/05_Dockerfile_Best_Practices]]
- [[10_Security/03_Secrets_Management]]
- [[00_Docker_MOC]]
