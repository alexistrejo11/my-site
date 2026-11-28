# Tags and Digests

> Tags are bookmarks; digests are fingerprints. Production deploys probably want the fingerprint.

---

## Tags

- Human-readable pointer: `myapp:1.4.2`, `nginx:latest`
- **Mutable** — `latest` can point to different content tomorrow
- Format: `[registry/][namespace/]repository[:tag]`

---

## Digests

- SHA256 of image manifest: `nginx@sha256:abc123…`
- **Immutable** — same digest → same content (modulo rare registry issues)
- `docker pull` resolves tag → digest; `docker inspect` shows both

---

## Reproducibility

| Approach | Trade-off |
| -------- | --------- |
| Pin tag (`:1.4.2`) | Easier to read; tag could be retagged |
| Pin digest | Verbose; strongest reproducibility |
| Semantic tags in CI | Promote `1.4.2` after tests — [[09_Registries_and_Distribution/03_Image_Publishing_Workflow]] |

---

## Commands

```bash
docker pull nginx:1.25
docker inspect --format='{{index .RepoDigests 0}}' nginx:1.25
docker tag myapp:build-42 registry.example.com/myapp:1.4.2
```

---

## Related notes

- [[09_Registries_and_Distribution/01_Docker_Hub]]
- [[09_Registries_and_Distribution/03_Image_Publishing_Workflow]]
- [[00_Docker_MOC]]
