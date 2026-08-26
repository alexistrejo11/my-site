# Dockerfile Best Practices

> None of this is law — but these habits tend to produce smaller, faster, safer images.

---

## Build performance

| Habit | Rationale |
| ----- | --------- |
| Order: deps → source | Better layer cache — [[02_Images/02_Image_Layers_and_Caching]] |
| `.dockerignore` | Keep `node_modules`, `.git`, secrets out of context |
| Multi-stage builds | Drop compilers from runtime — [[02_Images/04_Multi_Stage_Builds]] |
| Pin base image tags | `slim`, `alpine`, or digest — not bare `latest` in prod |

---

## Security-ish defaults

- Run as non-root `USER` when the app allows it
- Avoid `curl | bash` in `RUN` without checksums
- Use `--no-cache` on package managers where appropriate
- Scan images in CI — [[10_Security/02_Image_Scanning]]

---

## Process hygiene

- Prefer **exec form** `CMD` / `ENTRYPOINT` for PID 1 signal handling
- Consider `tini` or `dumb-init` if shell wrappers leave zombies
- One concern per container (Compose scales services instead)

---

## Smell checklist

- [ ] Image > 1GB for a small API — investigate layers
- [ ] Secrets in Dockerfile or env defaults
- [ ] `latest` only tagging in production
- [ ] Running as root without reason

---

## Related notes

- [[03_Dockerfile/01_Dockerfile_Syntax_and_Instructions]]
- [[10_Security/01_Running_as_Non_Root]]
- [[00_Docker_MOC]]
