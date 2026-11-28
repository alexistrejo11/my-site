# Docker in CI/CD

> CI agents build images, run tests in containers, push to registry — same artifacts you run in prod.

---

## Patterns

| Pattern | Notes |
| ------- | ----- |
| **Docker socket mount** | `docker build` on host daemon — fast, shared cache |
| **DinD** | Docker daemon inside job — isolated, heavier |
| **Kaniko / buildah** | Daemonless build in K8s |
| **BuildKit** | Cache mounts, secrets, parallel |

---

## Sketch (GitHub Actions-ish)

```yaml
- uses: docker/setup-buildx-action@v3
- uses: docker/login-action@v3
  with:
    registry: ghcr.io
- uses: docker/build-push-action@v5
  with:
    push: true
    tags: ghcr.io/org/app:${{ github.sha }}
```

Pair with scan step — [[10_Security/02_Image_Scanning]].

---

## Related notes

- [[09_Registries_and_Distribution/03_Image_Publishing_Workflow]]
- [[02_Images/04_Multi_Stage_Builds]]
- [[02_Cloud_Providers/AWS/Devops_Integration/CodeBuild]]
- [[00_Docker_MOC]]
