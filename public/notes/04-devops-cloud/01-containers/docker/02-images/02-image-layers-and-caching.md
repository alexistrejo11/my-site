# Image Layers and Caching

> Each Dockerfile instruction can become a layer. Order matters — change early layers and you invalidate everything below.

---

## Layers

- Images are a **stack** of filesystem diffs
- Identical layers are **deduplicated** on disk (content-addressed)
- `docker history <image>` shows layer commands (sizes are approximate)

---

## Build cache behavior (typical)

1. Docker compares instruction + context hash to cached layer
2. **Cache hit** → skip rebuild for that step and below (if parent unchanged)
3. **Cache miss** → rebuild this step and **all following** steps

Common pattern:

```dockerfile
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build
```

Dependencies install once; source edits only bust the later layers.

---

## Tips that usually help

| Practice | Why |
| -------- | --- |
| Stable instructions first | Maximize cache hits |
| `.dockerignore` | Smaller context, fewer accidental busts |
| Multi-stage builds | Drop build tooling from final image — [[02_Images/04_Multi_Stage_Builds]] |
| `docker build --no-cache` | When you suspect stale cache (debug only) |

BuildKit (`DOCKER_BUILDKIT=1`) adds smarter caching and parallel steps — worth enabling in CI.

---

## Related notes

- [[03_Dockerfile/05_Dockerfile_Best_Practices]]
- [[02_Images/04_Multi_Stage_Builds]]
- [[00_Docker_MOC]]
