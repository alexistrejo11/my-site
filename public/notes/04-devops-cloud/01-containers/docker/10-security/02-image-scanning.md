# Image Scanning

> Base images carry CVEs; scanning tells you what's there — fixing still takes judgment.

---

## Tools

| Tool | Notes |
| ---- | ----- |
| **Trivy** | Popular CLI/CI scanner |
| **Grype** | Anchore ecosystem |
| **Docker Scout / Hub** | Integrated with Hub |
| **Registry native** | ECR, Harbor, etc. |

```bash
trivy image myapp:1.0
```

---

## CI gate (example idea)

- Fail on **Critical** with fix available
- Allowlist with expiry for false positives
- Rescan on schedule — new CVEs appear on old tags

Scan the **artifact you deploy**, not just Dockerfile.

---

## Related notes

- [[09_Registries_and_Distribution/03_Image_Publishing_Workflow]]
- [[03_Dockerfile/05_Dockerfile_Best_Practices]]
- [[00_Docker_MOC]]
