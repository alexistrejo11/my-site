# Image Publishing Workflow

> Typical pipeline: commit → build image → test → scan → push tag → deploy by digest or semver.

---

## Stages

```text
git tag → CI docker build → unit/integration tests
       → scan (Trivy, Grype) → push registry
       → deploy staging → promote prod
```

---

## Tagging strategy (one approach)

| Tag | Use |
| --- | --- |
| `sha-<gitsha>` | Immutable traceability |
| `1.4.2` | Release semver |
| `main` | Rolling dev (optional) |

Prod deploy: pin **digest** or trusted semver after promotion ([[02_Images/03_Tags_and_Digests]]).

---

## Related notes

- [[11_Ecosystem_and_Advanced/02_Docker_in_CI_CD]]
- [[10_Security/02_Image_Scanning]]
- [[09_Registries_and_Distribution/02_Private_Registries]]
- [[00_Docker_MOC]]
