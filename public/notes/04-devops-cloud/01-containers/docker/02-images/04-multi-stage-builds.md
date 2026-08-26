# Multi-Stage Builds

> Build fat, ship slim — compile in one stage, copy artifacts into a minimal final stage.

---

## Why bother

| Problem | Multi-stage approach |
| ------- | -------------------- |
| Huge images (JDK, node_modules dev) | Final stage only has runtime + artifacts |
| Attack surface | Fewer packages in prod image |
| Secret leakage risk | Build secrets stay in build stage (with care) |

---

## Pattern

```dockerfile
# stage 1: build
FROM golang:1.22 AS builder
WORKDIR /src
COPY . .
RUN CGO_ENABLED=0 go build -o /app .

# stage 2: runtime
FROM gcr.io/distroless/static-debian12
COPY --from=builder /app /app
ENTRYPOINT ["/app"]
```

Only the last stage becomes the tagged image (unless you `--target` another).

---

## `--from` tricks

- Copy from **named stage** or **external image**
- Multiple build stages for test → lint → package pipelines

---

## Related notes

- [[03_Dockerfile/01_Dockerfile_Syntax_and_Instructions]]
- [[02_Images/02_Image_Layers_and_Caching]]
- [[03_Dockerfile/05_Dockerfile_Best_Practices]]
- [[00_Docker_MOC]]
