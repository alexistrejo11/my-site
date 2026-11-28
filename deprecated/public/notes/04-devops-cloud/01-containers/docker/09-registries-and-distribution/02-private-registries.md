# Private Registries

> When images shouldn't be public — host your own or use a cloud registry with IAM.

---

## Options

| Registry | Notes |
| -------- | ----- |
| **Harbor** | Self-hosted, CNCF-ish, RBAC, scanning |
| **AWS ECR** | IAM auth, integrates with ECS/EKS |
| **GCP Artifact Registry** | GKE default path |
| **Azure ACR** | Azure AD integration |
| **GitHub GHCR** | Packages tied to repos |

---

## Auth pattern

```bash
aws ecr get-login-password | docker login --username AWS --password-stdin <account>.dkr.ecr.region.amazonaws.com
docker tag myapp:latest <account>.dkr.ecr.region.amazonaws.com/myapp:1.0
docker push <account>.dkr.ecr.region.amazonaws.com/myapp:1.0
```

K8s pulls via `imagePullSecrets` — see K8s docs in vault.

---

## Related notes

- [[09_Registries_and_Distribution/03_Image_Publishing_Workflow]]
- [[02_Cloud_Providers/AWS/Computing/ECS_EKS]]
- [[00_Docker_MOC]]
