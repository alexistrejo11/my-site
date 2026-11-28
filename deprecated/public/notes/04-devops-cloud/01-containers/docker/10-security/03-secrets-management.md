# Secrets Management

> If it's in the image layer or git, assume it's leaked — inject at runtime from a proper store.

---

## Anti-patterns

- `ENV API_KEY=...` in Dockerfile
- Secrets in build context (`.dockerignore` helps but isn't enough)
- Baking `.env` into image

---

## Better options

| Layer | Approach |
| ----- | -------- |
| Compose | `secrets:` files or external secret drivers |
| Swarm | Docker secrets (mounted tmpfs) |
| K8s | Secrets + external vaults |
| CI | OIDC to cloud, short-lived tokens |

```yaml
secrets:
  db_password:
    file: ./db_password.txt
services:
  db:
    secrets:
      - db_password
```

---

## Build-time secrets (BuildKit)

```dockerfile
RUN --mount=type=secret,id=apikey pip install private-pkg
```

Secret not stored in layer if done correctly — still handle logs carefully.

---

## Related notes

- [[08_Docker_Compose/03_Environment_Variables_and_env_files]]
- [[01_Containers/Kubernetes/04_Configuration_and_Storage/01_ConfigMaps_and_Secrets]]
- [[00_Docker_MOC]]
